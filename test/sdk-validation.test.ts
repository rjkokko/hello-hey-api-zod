import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { client } from "../src/generated/client.gen.js";
import {
  getTaskById,
  getTaskByIdBroken,
  listTasks,
} from "../src/generated/sdk.gen.js";
import {
  startMockServer,
  type MockServerHandle,
} from "../src/server/mock-server.js";

let server: MockServerHandle;

describe("generated SDK response validation", () => {
  beforeAll(async () => {
    server = await startMockServer(0);
    client.setConfig({ baseUrl: `http://localhost:${server.port}` });
  });

  afterAll(async () => {
    await server.close();
  });

  it("returns valid data for /tasks", async () => {
    const response = await listTasks();
    expect(response.data).toBeDefined();
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.data?.[0]).toMatchObject({
      id: expect.any(String),
      title: expect.any(String),
      completed: expect.any(Boolean),
    });
  });

  it("returns valid data for /tasks/{id}", async () => {
    const response = await getTaskById({ path: { id: "t1" } });
    expect(response.data).toMatchObject({
      id: "t1",
      title: expect.any(String),
      completed: expect.any(Boolean),
    });
  });

  it("throws on invalid response shape for /tasks/{id}/broken", async () => {
    await expect(getTaskByIdBroken({ path: { id: "t1" } })).rejects.toThrow();
  });
});
