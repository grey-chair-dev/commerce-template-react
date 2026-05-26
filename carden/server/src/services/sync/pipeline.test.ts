import { describe, expect, it } from "vitest";

import { runSyncPipeline } from "./pipeline";

describe("runSyncPipeline", () => {
  it("dedupes, filters unmapped assets, and clusters geotagged memories", async () => {
    const result = await runSyncPipeline(
      {
        id: "source-drive",
        name: "Shared originals folder",
        type: "googleDrive",
        status: "idle",
        description: "Test source",
        linkedAt: "2024-05-26T10:00:00.000Z",
        lastSyncedAt: null,
      },
      [
        {
          id: "asset-1",
          providerId: "drive-1",
          sourceType: "googleDrive",
          checksum: "abc",
          imageUrl: "https://picsum.photos/seed/a/1200/900",
          thumbnailUrl: "https://picsum.photos/seed/a-thumb/400/300",
          productUrl: null,
          caption: "Dupont 1",
          rawExif: {
            latitude: 38.9096,
            longitude: -77.0434,
            DateTimeOriginal: "2024-03-28T10:00:00.000Z",
            ImageWidth: 1200,
            ImageHeight: 900,
          },
        },
        {
          id: "asset-2",
          providerId: "drive-2",
          sourceType: "googleDrive",
          checksum: "def",
          imageUrl: "https://picsum.photos/seed/b/1200/900",
          thumbnailUrl: "https://picsum.photos/seed/b-thumb/400/300",
          productUrl: null,
          caption: "Dupont 2",
          rawExif: {
            latitude: 38.9101,
            longitude: -77.0428,
            DateTimeOriginal: "2024-03-29T10:00:00.000Z",
            ImageWidth: 1200,
            ImageHeight: 900,
          },
        },
        {
          id: "asset-3",
          providerId: "drive-1",
          sourceType: "googleDrive",
          checksum: "abc",
          imageUrl: "https://picsum.photos/seed/c/1200/900",
          thumbnailUrl: "https://picsum.photos/seed/c-thumb/400/300",
          productUrl: null,
          caption: "Duplicate",
          rawExif: {
            latitude: 38.9096,
            longitude: -77.0434,
            DateTimeOriginal: "2024-03-28T10:00:00.000Z",
            ImageWidth: 1200,
            ImageHeight: 900,
          },
        },
        {
          id: "asset-4",
          providerId: "drive-4",
          sourceType: "googleDrive",
          checksum: "ghi",
          imageUrl: "https://picsum.photos/seed/d/1200/900",
          thumbnailUrl: "https://picsum.photos/seed/d-thumb/400/300",
          productUrl: null,
          caption: "No GPS",
          rawExif: {
            DateTimeOriginal: "2024-03-30T10:00:00.000Z",
            ImageWidth: 1200,
            ImageHeight: 900,
          },
        },
      ],
    );

    expect(result.createdAssets).toBe(2);
    expect(result.dedupedAssets).toBe(1);
    expect(result.mappedAssets).toBe(2);
    expect(result.skippedAssets).toBe(1);
    expect(result.groupedPlaces).toHaveLength(1);
    expect(result.groupedPlaces[0]?.locationName).toBe("Washington, DC");
  });
});
