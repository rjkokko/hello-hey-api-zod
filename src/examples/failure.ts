import { client } from "../generated/client.gen.js";
import { getTaskByIdBroken } from "../generated/sdk.gen.js";

export const runFailureExample = async (): Promise<void> => {
  client.setConfig({
    baseUrl: "http://localhost:4010",
  });

  try {
    await getTaskByIdBroken({
      path: { id: "t1" },
    });
    console.error("Expected validation to fail, but the call succeeded.");
    process.exitCode = 1;
  } catch (error: unknown) {
    console.log("Validation failed as expected.");
    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log(error);
    }
  }
};

if (process.argv[1] && import.meta.url.endsWith(process.argv[1])) {
  runFailureExample().catch((error: unknown) => {
    console.error("Failure example crashed unexpectedly", error);
    process.exit(1);
  });
}
