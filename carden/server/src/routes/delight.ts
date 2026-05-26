import type { FastifyInstance } from "fastify";

import { delightResponse } from "../lib/sampleData";
import { memoryStore } from "../lib/store";
import { getExportBlueprints } from "../services/delight/exports";
import { getJournalBlueprints } from "../services/delight/journal";
import { getNotificationBlueprints } from "../services/delight/notifications";
import { getRecapBlueprints } from "../services/delight/recaps";

export async function registerDelightRoutes(app: FastifyInstance) {
  app.get("/api/delight", async () => ({
    ...memoryStore.getDelight(),
    notifications: getNotificationBlueprints(delightResponse),
    journals: getJournalBlueprints(delightResponse),
    recaps: getRecapBlueprints(delightResponse),
    exportOptions: getExportBlueprints(delightResponse),
  }));
}
