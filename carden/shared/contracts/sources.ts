import { z } from "zod";

import { sourceTypeSchema, syncStatusSchema } from "./common";

export const sourceRecordSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: sourceTypeSchema,
  status: syncStatusSchema,
  description: z.string(),
  linkedAt: z.string(),
  lastSyncedAt: z.string().nullable(),
});

export const sourceConnectRequestSchema = z.object({
  type: sourceTypeSchema,
  name: z.string().min(1),
  folderId: z.string().optional(),
  albumId: z.string().optional(),
  notes: z.string().optional(),
});

export const sourceConnectResponseSchema = z.object({
  source: sourceRecordSchema,
});

export const syncResultSchema = z.object({
  sourceId: z.string(),
  createdAssets: z.number().int().nonnegative(),
  dedupedAssets: z.number().int().nonnegative(),
  mappedAssets: z.number().int().nonnegative(),
  skippedAssets: z.number().int().nonnegative(),
  message: z.string(),
});

export type SourceRecord = z.infer<typeof sourceRecordSchema>;
export type SourceConnectRequest = z.infer<typeof sourceConnectRequestSchema>;
export type SourceConnectResponse = z.infer<typeof sourceConnectResponseSchema>;
export type SyncResult = z.infer<typeof syncResultSchema>;
