import { z } from "zod";

export const sourceTypeSchema = z.enum([
  "googleDrive",
  "directUpload",
  "googlePhotosPicker",
]);

export const syncStatusSchema = z.enum([
  "idle",
  "running",
  "succeeded",
  "failed",
]);

export const latLngSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export const dateRangeSchema = z.object({
  start: z.string(),
  end: z.string(),
});

export type SourceType = z.infer<typeof sourceTypeSchema>;
export type SyncStatus = z.infer<typeof syncStatusSchema>;
export type LatLng = z.infer<typeof latLngSchema>;
export type DateRange = z.infer<typeof dateRangeSchema>;
