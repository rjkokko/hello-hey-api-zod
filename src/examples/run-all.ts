import { runFailureExample } from "./failure.js";
import { runSuccessExample } from "./success.js";
import { startMockServer } from "../server/mock-server.js";

const main = async (): Promise<void> => {
  const server = await startMockServer();
  try {
    console.log("Running success example...");
    await runSuccessExample();

    console.log("Running failure example...");
    await runFailureExample();
  } finally {
    await server.close();
  }
};

main().catch((error: unknown) => {
  console.error("Example runner failed", error);
  process.exit(1);
});
