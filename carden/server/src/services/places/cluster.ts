type Coordinates = {
  lat: number;
  lng: number;
};

export type ClusterCandidate = {
  id: string;
  coordinates: Coordinates;
  takenAt: string;
};

export type PlaceCluster = {
  id: string;
  centroid: Coordinates;
  members: ClusterCandidate[];
};

const EARTH_RADIUS_METERS = 6_371_000;

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

export function distanceBetween(first: Coordinates, second: Coordinates) {
  const deltaLat = toRadians(second.lat - first.lat);
  const deltaLng = toRadians(second.lng - first.lng);

  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(toRadians(first.lat)) *
      Math.cos(toRadians(second.lat)) *
      Math.sin(deltaLng / 2) ** 2;

  return 2 * EARTH_RADIUS_METERS * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function averageCoordinates(points: Coordinates[]): Coordinates {
  const { lat, lng } = points.reduce(
    (sum, point) => ({
      lat: sum.lat + point.lat,
      lng: sum.lng + point.lng,
    }),
    { lat: 0, lng: 0 },
  );

  return {
    lat: lat / points.length,
    lng: lng / points.length,
  };
}

export function clusterCandidatesByDistance(
  candidates: ClusterCandidate[],
  thresholdMeters: number,
) {
  const sorted = [...candidates].sort((left, right) =>
    left.takenAt.localeCompare(right.takenAt),
  );

  const clusters: PlaceCluster[] = [];

  for (const candidate of sorted) {
    const cluster = clusters.find(
      (existing) =>
        distanceBetween(existing.centroid, candidate.coordinates) <= thresholdMeters,
    );

    if (!cluster) {
      clusters.push({
        id: `cluster-${candidate.id}`,
        centroid: candidate.coordinates,
        members: [candidate],
      });
      continue;
    }

    cluster.members.push(candidate);
    cluster.centroid = averageCoordinates(
      cluster.members.map((member) => member.coordinates),
    );
  }

  return clusters;
}
