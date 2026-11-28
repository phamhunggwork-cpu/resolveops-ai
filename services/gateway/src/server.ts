import { z } from "zod";
import { buildApp } from "./app.js";

const config = z
  .object({
    HOST: z.literal("127.0.0.1").default("127.0.0.1"),
    PORT: z.coerce.number().int().min(1024).max(65535).default(3001),
  })
  .parse(process.env);
const app = buildApp();
for (const signal of ["SIGINT", "SIGTERM"] as const)
  process.once(signal, async () => {
    await app.close();
  });
try {
  await app.listen({ host: config.HOST, port: config.PORT });
  console.info(`ResolveOps gateway: http://${config.HOST}:${config.PORT}`);
} catch {
  console.error("Gateway failed to start; check port availability.");
  process.exitCode = 1;
}
