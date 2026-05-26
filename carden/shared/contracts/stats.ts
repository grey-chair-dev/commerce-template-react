import { z } from "zod";

export const relationshipStatSchema = z.object({
  label: z.string(),
  value: z.string(),
  detail: z.string(),
});

export const statsResponseSchema = z.object({
  highlights: z.array(relationshipStatSchema),
  topPlaces: z.array(
    z.object({
      placeId: z.string(),
      title: z.string(),
      photoCount: z.number().int().nonnegative(),
      visitCount: z.number().int().nonnegative(),
    }),
  ),
});

export type RelationshipStat = z.infer<typeof relationshipStatSchema>;
export type StatsResponse = z.infer<typeof statsResponseSchema>;
