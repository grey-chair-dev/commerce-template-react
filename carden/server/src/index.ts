import { buildApp } from "./app";
import { appConfig } from "./config";

const app = buildApp();

app
  .listen({
    host: "0.0.0.0",
    port: appConfig.serverPort,
  })
  .then(() => {
    console.log(`Our Places API listening on ${appConfig.serverPort}`);
  })
  .catch((error: unknown) => {
    app.log.error(error);
    process.exit(1);
  });
