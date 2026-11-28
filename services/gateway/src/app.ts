import Fastify from "fastify";
export function buildApp() {
  const app = Fastify({ logger: false, bodyLimit: 65536 });
  app.get("/api/health", async () => ({
    service: "resolveops-gateway",
    stage: "initialization",
    integrations: "not-connected",
  }));
  return app;
}
