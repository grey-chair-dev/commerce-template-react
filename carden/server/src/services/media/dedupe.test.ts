import { describe, expect, it } from "vitest";

import { dedupeAssets, type DedupeCandidate } from "./dedupe";

describe("dedupeAssets", () => {
  it("prefers provider identity before checksum fallback", () => {
    const assets: DedupeCandidate[] = [
      {
        id: "one",
        sourceType: "googleDrive",
        providerId: "drive-1",
        checksum: "abc",
        takenAt: "2024-06-01T10:00:00.000Z",
        width: 1200,
        height: 900,
      },
      {
        id: "two",
        sourceType: "googleDrive",
        providerId: "drive-1",
        checksum: "xyz",
        takenAt: "2024-06-01T10:00:00.000Z",
        width: 1200,
        height: 900,
      },
      {
        id: "three",
        sourceType: "directUpload",
        providerId: "upload-3",
        checksum: "abc",
        takenAt: "2024-06-01T10:00:00.000Z",
        width: 1200,
        height: 900,
      },
    ];

    const result = dedupeAssets(assets);

    expect(result.kept.map((asset) => asset.id)).toEqual(["one"]);
    expect(result.duplicates.map((asset) => asset.id)).toEqual(["two", "three"]);
  });
});
