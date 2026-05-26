import { z } from "zod";

import { dateRangeSchema } from "./common";

export const timelineEventSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  dateRange: dateRangeSchema,
  placeId: z.string(),
  placeTitle: z.string(),
  photoCount: z.number().int().nonnegative(),
  coverImageUrl: z.string().url(),
  type: z.enum(["visit", "trip", "milestone"]),
});

export const timelineResponseSchema = z.object({
  events: z.array(timelineEventSchema),
  years: z.array(z.number().int()),
});

export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type TimelineResponse = z.infer<typeof timelineResponseSchema>;
