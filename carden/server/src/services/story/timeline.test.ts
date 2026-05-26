import { describe, expect, it } from "vitest";

import { buildTimelineEvents } from "./timeline";

describe("buildTimelineEvents", () => {
  it("orders visits chronologically and surfaces milestone copy", () => {
    const events = buildTimelineEvents([
      {
        id: "dupont",
        title: "Dupont Circle",
        visits: [
          {
            id: "visit-2",
            title: "Cherry blossom walk",
            dateRange: {
              start: "2024-03-28T10:00:00.000Z",
              end: "2024-03-28T14:00:00.000Z",
            },
            photoCount: 8,
            summary: "Spring afternoon together.",
            season: "Spring",
          },
          {
            id: "visit-1",
            title: "First DC weekend",
            dateRange: {
              start: "2023-11-10T10:00:00.000Z",
              end: "2023-11-12T14:00:00.000Z",
            },
            photoCount: 15,
            summary: "Our first weekend in the city.",
            season: "Fall",
          },
        ],
        highlightImageUrl: "https://picsum.photos/seed/dupont/1200/900",
      },
    ]);

    expect(events[0]?.title).toBe("First DC weekend");
    expect(events[0]?.type).toBe("milestone");
    expect(events[1]?.subtitle).toContain("Spring afternoon");
  });
});
