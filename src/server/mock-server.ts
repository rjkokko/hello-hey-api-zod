import express from "express";
import { createServer, type Server } from "node:http";
import { fileURLToPath } from "node:url";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

const seedTasks: Task[] = [
  { id: "t1", title: "Write OpenAPI spec", completed: true },
  { id: "t2", title: "Generate SDK", completed: false },
  { id: "t3", title: "Validate responses", completed: false },
];

export const DEFAULT_PORT = 4010;

export type MockServerHandle = {
  close: () => Promise<void>;
  port: number;
};

export const startMockServer = async (
  port = DEFAULT_PORT,
): Promise<MockServerHandle> => {
  const app = express();

  app.get("/tasks", (_req, res) => {
    res.json(seedTasks);
  });

  app.get("/tasks/:id", (req, res) => {
    const task = seedTasks.find((item) => item.id === req.params.id);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }
    res.json(task);
  });

  app.get("/tasks/:id/broken", (req, res) => {
    const task =
      seedTasks.find((item) => item.id === req.params.id) ?? seedTasks[0];
    // Intentional contract violation for zod response validation demo.
    res.json({ ...task, completed: "yes" });
  });

  const server: Server = createServer(app);

  await new Promise<void>((resolve) => {
    server.listen(port, () => resolve());
  });

  const address = server.address();
  const resolvedPort =
    typeof address === "object" && address !== null ? address.port : port;

  return {
    close: async () => {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => {
          if (err) {
            reject(err);
            return;
          }
          resolve();
        });
      });
    },
    port: resolvedPort,
  };
};

const isDirectExecution = process.argv[1] === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  startMockServer(DEFAULT_PORT)
    .then(({ port }) => {
      console.log(`Mock server listening on http://localhost:${port}`);
    })
    .catch((error: unknown) => {
      console.error("Failed to start mock server", error);
      process.exit(1);
    });
}
