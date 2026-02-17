import { client } from "../generated/client.gen.js";
import { getTaskById, listTasks } from "../generated/sdk.gen.js";
import { Task } from "../generated/types.gen.js";

export const runSuccessExample = async (): Promise<void> => {
  // Custom headers can be set
  const headers = {
    "x-example-header": "hello-from-example-client",
  };

  // Base URL can be configured
  client.setConfig({
    baseUrl: "http://localhost:4010",
  });

  const listResponse = await listTasks({
    headers,
  });

  // Generated types can be accessed like `Task[]` here.
  const listData: Task[] = listResponse.data ?? [];
  listData.forEach((task) => {
    console.log(
      `Task ${task.id}: ${task.title} (completed: ${task.completed})`,
    );
  });

  console.log("Tasks count:", listData.length);

  const detailResponse = await getTaskById({
    path: { id: "t1" },
    headers,
    signal: AbortSignal.timeout(5000), // Timeout can be added.
  });
  console.log("Task t1:", detailResponse.data);

  // Incorrect OpenAPI contract can be patched. See `openapi-ts.config.ts`.
  if (detailResponse.data?.url) {
    console.log("Task URL:", detailResponse.data.url);
  }
};

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  runSuccessExample().catch((error: unknown) => {
    console.error("Success example failed", error);
    process.exit(1);
  });
}
