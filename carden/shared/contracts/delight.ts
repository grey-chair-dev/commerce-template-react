import { z } from "zod";

export const memoryNotificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  triggerType: z.enum(["anniversary", "seasonal", "revisit"]),
  enabled: z.boolean(),
});

export const journalEntrySchema = z.object({
  id: z.string(),
  placeId: z.string(),
  title: z.string(),
  content: z.string(),
  createdAt: z.string(),
});

export const recapCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  status: z.enum(["planned", "prototype"]),
});

export const exportOptionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  format: z.enum(["poster", "photoBook", "timeline"]),
});

export const delightResponseSchema = z.object({
  notifications: z.array(memoryNotificationSchema),
  journals: z.array(journalEntrySchema),
  recaps: z.array(recapCardSchema),
  exportOptions: z.array(exportOptionSchema),
});

export type DelightResponse = z.infer<typeof delightResponseSchema>;
