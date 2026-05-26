import type { FastifyInstance } from "fastify";

import { memoryStore } from "../lib/store";

export async function registerTimelineRoutes(app: FastifyInstance) {
  app.get("/api/timeline", async () => memoryStore.getTimeline());
}
