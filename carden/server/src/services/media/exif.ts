export type RawExifMetadata = {
  latitude?: number;
  longitude?: number;
  DateTimeOriginal?: string;
  CreateDate?: string;
  ImageWidth?: number;
  ImageHeight?: number;
  Make?: string;
  Model?: string;
};

export type NormalizedExif = {
  hasCoordinates: boolean;
  coordinates: { lat: number; lng: number } | null;
  takenAt: string | null;
  width: number | null;
  height: number | null;
  cameraMake: string | null;
  cameraModel: string | null;
};

function normalizeDate(value?: string) {
  if (!value) {
    return null;
  }

  return value.includes(":") && value.includes(" ")
    ? new Date(value.replace(/^(\d{4}):(\d{2}):(\d{2})/, "$1-$2-$3")).toISOString()
    : new Date(value).toISOString();
}

export function normalizeExifMetadata(metadata: RawExifMetadata): NormalizedExif {
  const hasCoordinates =
    typeof metadata.latitude === "number" && typeof metadata.longitude === "number";

  return {
    hasCoordinates,
    coordinates: hasCoordinates
      ? { lat: metadata.latitude!, lng: metadata.longitude! }
      : null,
    takenAt: normalizeDate(metadata.DateTimeOriginal ?? metadata.CreateDate),
    width: metadata.ImageWidth ?? null,
    height: metadata.ImageHeight ?? null,
    cameraMake: metadata.Make ?? null,
    cameraModel: metadata.Model ?? null,
  };
}
