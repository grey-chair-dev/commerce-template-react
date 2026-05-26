import { describe, expect, it } from "vitest";

import {
  clusterCandidatesByDistance,
  type ClusterCandidate,
} from "./cluster";

describe("clusterCandidatesByDistance", () => {
  it("merges photos captured in the same area into one place cluster", () => {
    const candidates: ClusterCandidate[] = [
      {
        id: "a",
        coordinates: { lat: 38.9096, lng: -77.0434 },
        takenAt: "2024-07-01T14:00:00.000Z",
      },
      {
        id: "b",
        coordinates: { lat: 38.9101, lng: -77.0428 },
        takenAt: "2024-07-02T14:00:00.000Z",
      },
      {
        id: "c",
        coordinates: { lat: 40.7128, lng: -74.006 },
        takenAt: "2024-08-01T14:00:00.000Z",
      },
    ];

    const clusters = clusterCandidatesByDistance(candidates, 150);

    expect(clusters).toHaveLength(2);
    expect(clusters[0]?.members.map((member) => member.id)).toEqual(["a", "b"]);
    expect(clusters[1]?.members.map((member) => member.id)).toEqual(["c"]);
  });
});
