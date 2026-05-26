import type { TimelineEvent } from "../../../../shared/contracts/timeline";

type VisitSeed = {
  id: string;
  title: string;
  dateRange: {
    start: string;
    end: string;
  };
  photoCount: number;
  summary: string;
  season: string | null;
};

type PlaceTimelineSeed = {
  id: string;
  title: string;
  visits: VisitSeed[];
  highlightImageUrl: string;
};

function getEventType(
  visit: VisitSeed,
  visitIndex: number,
): TimelineEvent["type"] {
  if (visitIndex === 0) {
    return "milestone";
  }

  const durationMs =
    new Date(visit.dateRange.end).getTime() - new Date(visit.dateRange.start).getTime();

  return durationMs >= 86_400_000 ? "trip" : "visit";
}

export function buildTimelineEvents(
  places: PlaceTimelineSeed[],
): TimelineEvent[] {
  return places
    .flatMap((place) =>
      [...place.visits]
        .sort((left, right) => left.dateRange.start.localeCompare(right.dateRange.start))
        .map((visit, index) => ({
          id: visit.id,
          title: visit.title,
          subtitle: visit.summary,
          dateRange: visit.dateRange,
          placeId: place.id,
          placeTitle: place.title,
          photoCount: visit.photoCount,
          coverImageUrl: place.highlightImageUrl,
          type: getEventType(visit, index),
        })),
    )
    .sort((left, right) => left.dateRange.start.localeCompare(right.dateRange.start));
}
