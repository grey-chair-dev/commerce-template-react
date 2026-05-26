import type { FastifyInstance } from "fastify";

import {
  sourceConnectRequestSchema,
  type SourceRecord,
} from "../../../shared/contracts/sources";
import { memoryStore } from "../lib/store";
import { GoogleDriveSourceAdapter } from "../services/sync/driveSource";
import { GooglePhotosPickerSourceAdapter } from "../services/sync/photosPickerSource";

const driveAdapter = new GoogleDriveSourceAdapter();
const pickerAdapter = new GooglePhotosPickerSourceAdapter();

export async function registerSourcesRoutes(app: FastifyInstance) {
  app.get("/api/sources", async () => ({
    sources: memoryStore.listSources(),
  }));

  app.post("/api/sources/drive/connect", async (request) => {
    const input = sourceConnectRequestSchema.parse({
      type: "googleDrive",
      ...(request.body as Record<string, unknown>),
    });

    return {
      source: memoryStore.connectSource(input),
    };
  });

  app.post("/api/sources/photos-picker/session", async (request) => {
    const input = sourceConnectRequestSchema.parse({
      type: "googlePhotosPicker",
      ...(request.body as Record<string, unknown>),
    });

    return {
      source: memoryStore.connectSource(input),
    };
  });

  app.post("/api/uploads", async (request) => {
    const input = sourceConnectRequestSchema.parse({
      type: "directUpload",
      ...(request.body as Record<string, unknown>),
    });

    return {
      source: memoryStore.connectSource(input),
      message:
        "Direct upload source scaffolded. Replace this route with presigned upload generation or multipart ingestion.",
    };
  });

  app.post<{ Params: { sourceId: string } }>(
    "/api/sources/:sourceId/sync",
    async (request, reply) => {
      const source = memoryStore
        .listSources()
        .find((item: SourceRecord) => item.id === request.params.sourceId);

      if (!source) {
        return reply.notFound("Source not found");
      }

      const result =
        source.type === "googleDrive"
          ? await driveAdapter.sync(source)
          : source.type === "googlePhotosPicker"
            ? await pickerAdapter.sync(source)
            : {
                sourceId: source.id,
                createdAssets: 1,
                dedupedAssets: 0,
                mappedAssets: 1,
                skippedAssets: 0,
                message:
                  "Direct upload sync scaffold complete. Replace this with actual upload processing and EXIF extraction.",
              };

      memoryStore.recordSync(result);

      return result;
    },
  );
}
