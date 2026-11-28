-- DESIGN BASELINE, NOT EXECUTED AGAINST A LIVE SUPABASE PROJECT.
-- Intended for a new disposable Supabase project. Review in staging first.
-- This is a schema specification, not a generated Supabase CLI migration.
begin;
create schema if not exists extensions;
create extension if not exists vector with schema extensions;

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 120),
  created_at timestamptz not null default now()
);
create table public.memberships (
  org_id uuid not null references public.organizations(id),
  user_id uuid not null references auth.users(id),
  role text not null check (role in ('owner','reviewer','operator')),
  primary key (org_id,user_id)
);
create index memberships_user_idx on public.memberships(user_id,org_id);

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id),
  provider text not null,
  external_thread_id text not null,
  requester_email text not null,
  identity_verified_at timestamptz,
  authorized_order_id bigint,
  revision integer not null default 1 check (revision > 0),
  status text not null default 'queued' check (status in ('queued','investigating','awaiting_approval','escalated','approved','accepted','closed')),
  priority text not null default 'normal' check (priority in ('normal','high')),
  due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(org_id,id), unique(org_id,provider,external_thread_id)
);
create index tickets_queue_idx on public.tickets(org_id,status,due_at);

create table public.inbound_events (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id),
  provider text not null,
  external_event_id text not null,
  payload_hash text not null check (payload_hash ~ '^[0-9a-f]{64}$'),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  ticket_id uuid,
  status text not null default 'queued' check (status in ('queued','processing','done','dead_letter')),
  attempts integer not null default 0 check (attempts >= 0),
  lease_id uuid,
  lease_until timestamptz,
  next_attempt_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(org_id,provider,external_event_id),
  foreign key(org_id,ticket_id) references public.tickets(org_id,id)
);
create index inbound_due_idx on public.inbound_events(next_attempt_at)
  where status = 'queued';

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  ticket_id uuid not null,
  provider text not null,
  external_message_id text not null,
  direction text not null check (direction in ('inbound','outbound')),
  body_text text not null check (length(body_text) <= 12000),
  created_at timestamptz not null default now(),
  foreign key(org_id,ticket_id) references public.tickets(org_id,id),
  unique(org_id,provider,external_message_id)
);
create index messages_ticket_idx on public.messages(org_id,ticket_id,created_at);

create table public.kb_documents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id),
  source_key text not null,
  source_url text not null,
  title text not null,
  version integer not null check (version > 0),
  content_hash text not null,
  status text not null default 'draft' check (status in ('draft','active','retired')),
  effective_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique(org_id,id), unique(org_id,source_key,version)
);
create unique index kb_one_active_idx on public.kb_documents(org_id,source_key) where status='active';
create table public.kb_chunks (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  document_id uuid not null,
  ordinal integer not null check (ordinal >= 0),
  content text not null,
  embedding extensions.vector(1536) not null,
  embedding_model text not null default 'text-embedding-3-small',
  created_at timestamptz not null default now(),
  foreign key(org_id,document_id) references public.kb_documents(org_id,id),
  unique(org_id,document_id,ordinal)
);
create index kb_chunks_document_idx on public.kb_chunks(org_id,document_id);
-- Exact cosine scan first for a small demo corpus; add HNSW after measurement.

create table public.investigations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  ticket_id uuid not null,
  ticket_revision integer not null,
  prompt_version text not null,
  model text not null,
  status text not null check (status in ('running','succeeded','failed','escalated')),
  tool_trace jsonb not null default '[]'::jsonb,
  structured_output jsonb,
  input_tokens integer check (input_tokens >= 0),
  output_tokens integer check (output_tokens >= 0),
  duration_ms integer check (duration_ms >= 0),
  created_at timestamptz not null default now(),
  foreign key(org_id,ticket_id) references public.tickets(org_id,id),
  unique(org_id,id)
);
create index investigations_ticket_idx on public.investigations(org_id,ticket_id,created_at);

create table public.drafts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  ticket_id uuid not null,
  investigation_id uuid not null,
  version integer not null check (version > 0),
  ticket_revision integer not null,
  body_text text not null check (length(body_text) between 1 and 6000),
  citations jsonb not null default '[]'::jsonb,
  content_hash text not null check (content_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  foreign key(org_id,ticket_id) references public.tickets(org_id,id),
  foreign key(org_id,investigation_id) references public.investigations(org_id,id),
  unique(org_id,id), unique(org_id,id,content_hash), unique(org_id,ticket_id,version)
);
create table public.approvals (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  draft_id uuid not null,
  draft_hash text not null,
  reviewer_id uuid not null references auth.users(id),
  decision text not null check (decision in ('approved','rejected')),
  reason text,
  created_at timestamptz not null default now(),
  foreign key(org_id,draft_id,draft_hash) references public.drafts(org_id,id,content_hash),
  unique(org_id,draft_id), unique(org_id,id,decision)
);
create table public.outbox (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null,
  ticket_id uuid not null,
  ticket_revision integer not null,
  approval_id uuid not null,
  approval_decision text not null default 'approved' check (approval_decision='approved'),
  idempotency_key text not null check (length(idempotency_key) between 1 and 256),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  payload_hash text not null,
  status text not null default 'queued' check (status in ('queued','sending','retry','accepted','delivered','bounced','cancelled_stale','manual_reconcile','dead_letter')),
  attempts integer not null default 0 check (attempts >= 0),
  first_attempt_at timestamptz,
  next_attempt_at timestamptz not null default now(),
  lease_id uuid,
  lease_until timestamptz,
  provider_message_id text,
  last_error_code text,
  created_at timestamptz not null default now(),
  foreign key(org_id,ticket_id) references public.tickets(org_id,id),
  foreign key(org_id,approval_id,approval_decision) references public.approvals(org_id,id,decision),
  unique(org_id,approval_id), unique(org_id,idempotency_key), unique(org_id,provider_message_id)
);
create index outbox_due_idx on public.outbox(next_attempt_at) where status in ('queued','retry');
create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id),
  actor_id uuid,
  correlation_id uuid not null,
  event_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index audit_correlation_idx on public.audit_events(org_id,correlation_id,created_at);

-- A staff member sees only their memberships; this policy has no self-join.
alter table public.memberships enable row level security;
revoke all on public.memberships from anon, authenticated;
grant select on public.memberships to authenticated;
create policy memberships_own_read on public.memberships for select to authenticated
  using(user_id=(select auth.uid()));

-- Staff read access only. All mutation paths go through authenticated gateway
-- transactions, with explicit org AND reviewer-role checks. service_role bypasses
-- RLS and is never available to the browser or an AI tool.
do $$
declare t text;
begin
  foreach t in array array['organizations','tickets','inbound_events','messages','kb_documents','kb_chunks','investigations','drafts','approvals','outbox','audit_events'] loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from anon, authenticated',t);
    execute format('grant all on public.%I to service_role',t);
  end loop;
  foreach t in array array['tickets','messages','kb_documents','investigations','drafts','approvals','outbox','audit_events'] loop
    execute format('grant select on public.%I to authenticated',t);
    execute format('create policy org_staff_read on public.%I for select to authenticated using (exists (select 1 from public.memberships m where m.org_id=%I.org_id and m.user_id=(select auth.uid())))',t,t);
  end loop;
end $$;
grant all on public.memberships to service_role;
grant select on public.organizations to authenticated;
create policy org_read on public.organizations for select to authenticated
  using(exists(select 1 from public.memberships m where m.org_id=organizations.id and m.user_id=(select auth.uid())));
-- inbound_events, kb_chunks: no client grants; only gateway access.

-- A payload in the outbox is an immutable send snapshot; status can still change.
create function public.guard_outbox_payload() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if row(new.org_id,new.ticket_id,new.ticket_revision,new.approval_id,new.idempotency_key,new.payload,new.payload_hash)
     is distinct from row(old.org_id,old.ticket_id,old.ticket_revision,old.approval_id,old.idempotency_key,old.payload,old.payload_hash)
  then raise exception 'outbox send snapshot is immutable'; end if;
  return new;
end $$;
revoke all on function public.guard_outbox_payload() from public,anon,authenticated;
create trigger outbox_payload_immutable before update on public.outbox
  for each row execute function public.guard_outbox_payload();
-- Draft text and decisions are append-only. Corrections create new draft rows.
create function public.deny_record_update() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  raise exception 'append-only record: create a new version instead';
end $$;
revoke all on function public.deny_record_update() from public,anon,authenticated;
create trigger drafts_append_only before update on public.drafts
  for each row execute function public.deny_record_update();
create trigger approvals_append_only before update on public.approvals
  for each row execute function public.deny_record_update();
create trigger audit_append_only before update on public.audit_events
  for each row execute function public.deny_record_update();
commit;

-- REQUIRED GATEWAY TRANSACTIONS (implementation recipe; parameterized SQL only):
-- Intake: unique event INSERT ON CONFLICT; reject same key/different hash;
-- lock ticket; insert message; increment revision; cancel queued stale outbox;
-- commit before returning HTTP 202, then issue a best-effort n8n wakeup.
-- Approval: verify JWT and membership reviewer/owner; SELECT ticket FOR UPDATE;
-- check ticket revision and draft hash; INSERT approval + outbox + audit; COMMIT.
-- Dispatch: lock ticket, validate revision, claim outbox with lease_id fencing;
-- external send after commit. New inbound while sending cannot retract email;
-- mark review_required in audit and do not promise exactly-once delivery.
-- Claim query shape: SELECT ... FOR UPDATE SKIP LOCKED LIMIT $1;
-- every completion UPDATE uses WHERE id=$id AND lease_id=$lease.
