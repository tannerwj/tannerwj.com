import { spawn } from "node:child_process";
import { once } from "node:events";
import { server } from "./preview-server.mjs";

server.listen(0, "127.0.0.1");
await once(server, "listening");

try {
  const tests = spawn("npm", ["run", "test:e2e", "--", "--target", "api"], {
    stdio: "inherit",
    env: {
      ...process.env,
      E2E_BASE_URL: `http://127.0.0.1:${server.address().port}`,
      E2E_TELEMETRY_DISABLED: "1",
    },
  });
  const [code] = await once(tests, "exit");
  process.exitCode = code ?? 1;
} finally {
  server.close();
}
