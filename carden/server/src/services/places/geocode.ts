type ReverseGeocodeResult = {
  label: string;
  city: string | null;
  region: string | null;
};

const knownLocations = [
  {
    bounds: { latMin: 38.88, latMax: 38.93, lngMin: -77.08, lngMax: -77.0 },
    label: "Washington, DC",
    city: "Washington",
    region: "DC",
  },
  {
    bounds: { latMin: 50.06, latMax: 50.11, lngMin: 14.39, lngMax: 14.48 },
    label: "Prague, Czech Republic",
    city: "Prague",
    region: "Czech Republic",
  },
];

export async function reverseGeocodeCoordinates(
  lat: number,
  lng: number,
): Promise<ReverseGeocodeResult> {
  const match = knownLocations.find(
    ({ bounds }) =>
      lat >= bounds.latMin &&
      lat <= bounds.latMax &&
      lng >= bounds.lngMin &&
      lng <= bounds.lngMax,
  );

  if (match) {
    return {
      label: match.label,
      city: match.city,
      region: match.region,
    };
  }

  return {
    label: `${lat.toFixed(3)}, ${lng.toFixed(3)}`,
    city: null,
    region: null,
  };
}
