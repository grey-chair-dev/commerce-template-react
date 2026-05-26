import type { FastifyInstance } from "fastify";

import { memoryStore } from "../lib/store";

export async function registerPlacesRoutes(app: FastifyInstance) {
  app.get("/api/places", async () => memoryStore.getPlaces());

  app.get<{ Params: { placeId: string } }>(
    "/api/places/:placeId",
    async (request, reply) => {
      const place = memoryStore.getPlace(request.params.placeId);

      if (!place) {
        return reply.notFound("Place not found");
      }

      return place;
    },
  );
}
