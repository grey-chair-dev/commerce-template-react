import { describe, expect, it } from "vitest";

import { buildRelationshipStats } from "./stats";

describe("buildRelationshipStats", () => {
  it("summarizes top places and milestone metrics from places", () => {
    const stats = buildRelationshipStats([
      {
        id: "georgetown",
        title: "Georgetown Waterfront",
        photoCount: 24,
        visitCount: 6,
        firstVisit: "2023-08-01T10:00:00.000Z",
        lastVisit: "2024-05-01T10:00:00.000Z",
        locationName: "Washington, DC",
      },
      {
        id: "prague",
        title: "Prague Old Town",
        photoCount: 11,
        visitCount: 2,
        firstVisit: "2024-01-10T10:00:00.000Z",
        lastVisit: "2024-01-14T10:00:00.000Z",
        locationName: "Prague, Czech Republic",
      },
    ]);

    expect(stats.topPlaces[0]?.placeId).toBe("georgetown");
    expect(stats.highlights.some((item) => item.label === "Favorite spot")).toBe(true);
    expect(stats.highlights.some((item) => item.label === "Cities together")).toBe(true);
  });
});
