import { client } from "../generated/client.gen.js";
import { getTaskById, listTasks } from "../generated/sdk.gen.js";

export const runSuccessExample = async (): Promise<void> => {
  const headers = {
    "x-example-header": "hello-from-example-client",
  };

  client.setConfig({
    baseUrl: "http://localhost:4010",
  });

  const listResponse = await listTasks({
    headers,
  });
  const listData = listResponse.data ?? [];
  listData.forEach((task) => {
    console.log(
      `Task ${task.id}: ${task.title} (completed: ${task.completed})`,
    );
  });

  console.log("Tasks count:", listData.length);

  const detailResponse = await getTaskById({
    path: { id: "t1" },
    headers,
  });
  console.log("Task t1:", detailResponse.data);
};

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  runSuccessExample().catch((error: unknown) => {
    console.error("Success example failed", error);
    process.exit(1);
  });
}
