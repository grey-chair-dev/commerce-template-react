import type {
  SourceRecord,
} from "../../../../shared/contracts/sources";

import { runSyncPipeline } from "./pipeline";
import type { SyncPipelineResult, SyncSourceAdapter } from "./types";

export class GooglePhotosPickerSourceAdapter implements SyncSourceAdapter {
  readonly type = "googlePhotosPicker" as const;

  async sync(source: SourceRecord): Promise<SyncPipelineResult> {
    const result = await runSyncPipeline(source, [
      {
        id: `${source.id}-picked-1`,
        providerId: "picked-1",
        sourceType: "googlePhotosPicker",
        checksum: "picked-a",
        imageUrl: "https://picsum.photos/seed/picked-a/1200/900",
        thumbnailUrl: "https://picsum.photos/seed/picked-a-thumb/400/300",
        productUrl: "https://photos.google.com/",
        caption: "Picker enrichment",
        rawExif: {
          DateTimeOriginal: "2024-03-30T10:00:00.000Z",
          ImageWidth: 1200,
          ImageHeight: 900,
        },
      },
    ]);

    return {
      ...result,
      message:
        "Photos Picker scaffold complete. GPS-less items are preserved as enrichment-only imports.",
    };
  }
}
