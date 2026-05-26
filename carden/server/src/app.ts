import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import Fastify from "fastify";

import { appConfig } from "./config";
import { registerAuthRoutes } from "./routes/auth";
import { registerDelightRoutes } from "./routes/delight";
import { registerPlacesRoutes } from "./routes/places";
import { registerSourcesRoutes } from "./routes/sources";
import { registerStatsRoutes } from "./routes/stats";
import { registerTimelineRoutes } from "./routes/timeline";

export function buildApp() {
  const app = Fastify({
    logger: false,
  });

  app.register(sensible);
  app.register(cookie, {
    secret: appConfig.sessionSecret,
  });
  app.register(cors, {
    origin: true,
    credentials: true,
  });

  app.get("/api/health", async () => ({
    ok: true,
    service: "our-places-api",
  }));

  app.register(registerAuthRoutes);
  app.register(registerPlacesRoutes);
  app.register(registerSourcesRoutes);
  app.register(registerTimelineRoutes);
  app.register(registerStatsRoutes);
  app.register(registerDelightRoutes);

  return app;
}
