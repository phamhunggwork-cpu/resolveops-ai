// Executable in-memory specification. No live AI, database, n8n or email calls.
import { createHash, randomUUID } from 'node:crypto';

export class DomainError extends Error {
  constructor(code) { super(code); this.code = code; }
}
const requireThat = (test, code) => { if (!test) throw new DomainError(code); };
const hash = x => createHash('sha256').update(JSON.stringify(x)).digest('hex');
const categories = new Set(['order_status', 'returns', 'product', 'complaint', 'other']);

export class Desk {
  constructor() { this.events = new Map(); this.cases = new Map(); this.drafts = new Map(); this.outbox = new Map(); }
  authorize(principal, tenant, roles = ['owner', 'reviewer', 'operator']) {
    requireThat(principal?.tenant === tenant && roles.includes(principal.role), 'FORBIDDEN');
  }
  receive(tenant, event) {
    requireThat(typeof tenant === 'string' && tenant.length > 0, 'INVALID_TENANT');
    requireThat(event && ['provider', 'event_id', 'thread_id', 'text'].every(k => typeof event[k] === 'string' && event[k].length > 0), 'INVALID_EVENT');
    requireThat(event.text.length <= 12000, 'PAYLOAD_TOO_LARGE');
    const key = JSON.stringify([tenant, event.provider, event.event_id]);
    const fingerprint = hash(event);
    if (this.events.has(key)) {
      requireThat(this.events.get(key).hash === fingerprint, 'IDEMPOTENCY_CONFLICT');
      return { ...this.events.get(key), duplicate: true };
    }
    const caseKey = JSON.stringify([tenant, event.provider, event.thread_id]);
    let c = this.cases.get(caseKey);
    if (!c) { c = { id: randomUUID(), tenant, revision: 0, state: 'queued', messages: [] }; this.cases.set(caseKey, c); }
    c.revision++;
    c.messages.push(event.text);
    c.state = 'queued';
    // A new inbound message invalidates every unsent outbox entry for the case.
    for (const o of this.outbox.values()) if (o.case_id === c.id && ['queued', 'retry'].includes(o.state)) o.state = 'cancelled_stale';
    const receipt = { case_id: c.id, revision: c.revision, hash: fingerprint };
    this.events.set(key, receipt);
    return { ...receipt, duplicate: false };
  }
  getCase(id) { const c = [...this.cases.values()].find(x => x.id === id); requireThat(c, 'NOT_FOUND'); return c; }
  readOrder(principal, caseId, order, verifiedEmail) {
    const c = this.getCase(caseId); this.authorize(principal, c.tenant);
    requireThat(order.tenant === c.tenant && order.verified_identity === true && verifiedEmail.toLowerCase() === order.billing_email.toLowerCase(), 'IDENTITY_REQUIRED');
    // Production gateway also binds order.id to an authorized case-order mapping.
    return { order_id: order.id, status: order.status, updated_at: order.updated_at };
  }
  callTool(name) { requireThat(['get_order_status', 'search_policies', 'get_product_facts'].includes(name), 'TOOL_NOT_ALLOWED'); return name; }
  draft(principal, caseId, revision, result, validChunks = []) {
    const c = this.getCase(caseId); this.authorize(principal, c.tenant);
    requireThat(c.revision === revision, 'STALE_CASE');
    requireThat(result && categories.has(result.category) && typeof result.reply === 'string' && result.reply.length > 0 && result.reply.length <= 6000 && Array.isArray(result.citations), 'INVALID_AI_OUTPUT');
    requireThat(result.citations.length > 0 || ['order_status', 'complaint', 'other'].includes(result.category), 'EVIDENCE_REQUIRED');
    requireThat(result.citations.every(x => validChunks.some(v => v.id === x.id && v.version === x.version && v.active && v.tenant === c.tenant)), 'INVALID_CITATION');
    requireThat(['complaint', 'other'].includes(result.category) ? result.escalate === true : true, 'ESCALATION_REQUIRED');
    const payload = { reply: result.reply, category: result.category, citations: result.citations };
    const d = { id: randomUUID(), tenant: c.tenant, case_id: caseId, revision, payload: structuredClone(payload), hash: hash(payload) };
    this.drafts.set(d.id, d); c.state = result.escalate ? 'escalated' : 'awaiting_approval';
    return structuredClone(d);
  }
  approve(principal, draftId, expectedHash, recipient) {
    const d = this.drafts.get(draftId); requireThat(d, 'NOT_FOUND'); this.authorize(principal, d.tenant, ['owner', 'reviewer']);
    const c = this.getCase(d.case_id);
    requireThat(c.revision === d.revision, 'STALE_DRAFT');
    requireThat(d.hash === expectedHash && d.hash === hash(d.payload), 'DRAFT_CHANGED');
    requireThat(typeof recipient === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient), 'INVALID_RECIPIENT');
    // Production recipient is loaded from verified ticket data, never client input.
    const existing = [...this.outbox.values()].find(o => o.draft_id === d.id);
    if (existing) { requireThat(existing.recipient === recipient, 'IDEMPOTENCY_CONFLICT'); return structuredClone(existing); }
    const o = { id: randomUUID(), draft_id: d.id, case_id: d.case_id, revision: d.revision, tenant: d.tenant, recipient, payload: structuredClone(d.payload), state: 'queued', attempts: 0, first_attempt_at: null, key: `reply/${d.id}` };
    this.outbox.set(o.id, o); c.state = 'approved'; return structuredClone(o);
  }
  dispatch(outboxId, now, send) {
    const o = this.outbox.get(outboxId); requireThat(o, 'NOT_FOUND');
    if (!['queued', 'retry'].includes(o.state)) return structuredClone(o);
    if (this.getCase(o.case_id).revision !== o.revision) { o.state = 'cancelled_stale'; return structuredClone(o); }
    if (o.first_attempt_at !== null && now - o.first_attempt_at >= 23 * 3600000) { o.state = 'manual_reconcile'; return structuredClone(o); }
    if (o.attempts >= 6) { o.state = 'dead_letter'; return structuredClone(o); }
    o.first_attempt_at ??= now; o.attempts++; o.state = 'sending';
    try {
      const response = send({ key: o.key, recipient: o.recipient, payload: structuredClone(o.payload) });
      if (response.status === 200 && response.id) { o.state = 'accepted'; o.provider_id = response.id; }
      else if ([429, 500, 502, 503, 504].includes(response.status) || (response.status === 409 && response.error_code === 'concurrent_idempotent_requests')) o.state = 'retry';
      else o.state = 'dead_letter';
    } catch { o.state = 'retry'; }
    return structuredClone(o);
  }
}

export function retryDelayMs(attempt, retryAfterSeconds = 0, random = Math.random) {
  requireThat(Number.isInteger(attempt) && attempt >= 1, 'INVALID_ATTEMPT');
  return Math.max(retryAfterSeconds * 1000, Math.min(900000, 5000 * 2 ** (attempt - 1)) * (0.5 + random() * 0.5));
}
