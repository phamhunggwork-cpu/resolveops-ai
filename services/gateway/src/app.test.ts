import { afterEach, expect, test } from "vitest";
import { buildApp } from "./app.js";

const app = buildApp();
afterEach(async () => {
  await app.close();
});
test("local health exposes initialization state without advertising live dependencies", async () => {
  const response = await app.inject({ method: "GET", url: "/api/health" });
  expect(response.statusCode).toBe(200);
  expect(response.json()).toEqual({
    service: "resolveops-gateway",
    stage: "initialization",
    integrations: "not-connected",
  });
  const absent = await app.inject({
    method: "POST",
    url: "/v1/intake",
    payload: { text: "must not pretend to process tickets" },
  });
  expect(absent.statusCode).toBe(404);
});
