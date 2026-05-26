import type { FastifyInstance } from "fastify";

import { memoryStore } from "../lib/store";

export async function registerStatsRoutes(app: FastifyInstance) {
  app.get("/api/stats", async () => memoryStore.getStats());
}
