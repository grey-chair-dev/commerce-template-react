import type {
  SourceRecord,
} from "../../../../shared/contracts/sources";

import { runSyncPipeline } from "./pipeline";
import type { SyncPipelineResult, SyncSourceAdapter } from "./types";

export class GoogleDriveSourceAdapter implements SyncSourceAdapter {
  readonly type = "googleDrive" as const;

  async sync(source: SourceRecord): Promise<SyncPipelineResult> {
    return runSyncPipeline(source, [
      {
        id: `${source.id}-asset-1`,
        providerId: "drive-asset-1",
        sourceType: "googleDrive",
        checksum: "drive-a",
        imageUrl: "https://picsum.photos/seed/drive-a/1200/900",
        thumbnailUrl: "https://picsum.photos/seed/drive-a-thumb/400/300",
        productUrl: null,
        caption: "Drive import",
        rawExif: {
          latitude: 38.9096,
          longitude: -77.0434,
          DateTimeOriginal: "2024-03-28T10:00:00.000Z",
          ImageWidth: 1200,
          ImageHeight: 900,
        },
      },
      {
        id: `${source.id}-asset-2`,
        providerId: "drive-asset-2",
        sourceType: "googleDrive",
        checksum: "drive-b",
        imageUrl: "https://picsum.photos/seed/drive-b/1200/900",
        thumbnailUrl: "https://picsum.photos/seed/drive-b-thumb/400/300",
        productUrl: null,
        caption: "Drive import 2",
        rawExif: {
          latitude: 38.9101,
          longitude: -77.0428,
          DateTimeOriginal: "2024-03-29T10:00:00.000Z",
          ImageWidth: 1200,
          ImageHeight: 900,
        },
      },
      {
        id: `${source.id}-asset-3`,
        providerId: "drive-asset-3",
        sourceType: "googleDrive",
        checksum: "drive-c",
        imageUrl: "https://picsum.photos/seed/drive-c/1200/900",
        thumbnailUrl: "https://picsum.photos/seed/drive-c-thumb/400/300",
        productUrl: null,
        caption: "Missing GPS",
        rawExif: {
          DateTimeOriginal: "2024-03-29T10:00:00.000Z",
          ImageWidth: 1200,
          ImageHeight: 900,
        },
      },
    ]);
  }
}
