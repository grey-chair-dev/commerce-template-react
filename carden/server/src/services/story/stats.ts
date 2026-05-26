import type {
  RelationshipStat,
  StatsResponse,
} from "../../../../shared/contracts/stats";

type StatsPlaceSeed = {
  id: string;
  title: string;
  photoCount: number;
  visitCount: number;
  firstVisit: string;
  lastVisit: string;
  locationName: string;
};

function buildHighlights(places: StatsPlaceSeed[]): RelationshipStat[] {
  if (places.length === 0) {
    return [];
  }

  const favoritePlace = [...places].sort(
    (left, right) => right.photoCount - left.photoCount,
  )[0]!;
  const firstMemory = [...places].sort((left, right) =>
    left.firstVisit.localeCompare(right.firstVisit),
  )[0]!;
  const uniqueCities = new Set(places.map((place) => place.locationName));
  const totalVisits = places.reduce((sum, place) => sum + place.visitCount, 0);

  return [
    {
      label: "Favorite spot",
      value: favoritePlace.title,
      detail: `${favoritePlace.photoCount} photos across ${favoritePlace.visitCount} visits`,
    },
    {
      label: "Cities together",
      value: `${uniqueCities.size}`,
      detail: "Distinct cities or landmark clusters mapped together",
    },
    {
      label: "Total visits",
      value: `${totalVisits}`,
      detail: "Documented returns across every mapped place",
    },
    {
      label: "First memory",
      value: firstMemory.title,
      detail: new Date(firstMemory.firstVisit).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    },
  ];
}

export function buildRelationshipStats(places: StatsPlaceSeed[]): StatsResponse {
  return {
    highlights: buildHighlights(places),
    topPlaces: [...places]
      .sort((left, right) => right.photoCount - left.photoCount)
      .slice(0, 5)
      .map((place) => ({
        placeId: place.id,
        title: place.title,
        photoCount: place.photoCount,
        visitCount: place.visitCount,
      })),
  };
}
