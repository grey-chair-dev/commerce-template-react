import { z } from "zod";

import { dateRangeSchema, latLngSchema } from "./common";

export const memoryAssetSchema = z.object({
  id: z.string(),
  providerId: z.string(),
  sourceType: z.string(),
  imageUrl: z.string().url(),
  thumbnailUrl: z.string().url(),
  takenAt: z.string(),
  caption: z.string().nullable(),
  productUrl: z.string().url().nullable(),
  coordinates: latLngSchema,
});

export const placeSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  locationName: z.string(),
  centroid: latLngSchema,
  firstVisit: z.string(),
  lastVisit: z.string(),
  visitCount: z.number().int().nonnegative(),
  photoCount: z.number().int().nonnegative(),
  dateRange: dateRangeSchema,
  highlightImageUrl: z.string().url(),
  tags: z.array(z.string()),
});

export const placeVisitSchema = z.object({
  id: z.string(),
  title: z.string(),
  dateRange: dateRangeSchema,
  photoCount: z.number().int().nonnegative(),
  summary: z.string(),
  season: z.string().nullable(),
});

export const placeDetailSchema = placeSummarySchema.extend({
  summary: z.string(),
  revisitStory: z.string(),
  visits: z.array(placeVisitSchema),
  assets: z.array(memoryAssetSchema),
});

export const placesResponseSchema = z.object({
  places: z.array(placeSummarySchema),
  stats: z.object({
    totalPlaces: z.number().int().nonnegative(),
    totalPhotos: z.number().int().nonnegative(),
    totalVisits: z.number().int().nonnegative(),
  }),
});

export type MemoryAsset = z.infer<typeof memoryAssetSchema>;
export type PlaceSummary = z.infer<typeof placeSummarySchema>;
export type PlaceVisit = z.infer<typeof placeVisitSchema>;
export type PlaceDetail = z.infer<typeof placeDetailSchema>;
export type PlacesResponse = z.infer<typeof placesResponseSchema>;
