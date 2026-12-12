const app = require("./app");
const env = require("./config/env");

const server = app.listen(env.port, () => {
  console.log(`Student API running at http://localhost:${env.port}`);
  console.log(`Environment: ${env.nodeEnv}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down...`);

  server.close((error) => {
    if (error) {
      console.error("Shutdown error:", error);
      process.exitCode = 1;
      return;
    }

    console.log("HTTP server closed.");
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
