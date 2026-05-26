import type { SourceRecord } from "../../../../shared/contracts/sources";

import { dedupeAssets } from "../media/dedupe";
import { normalizeExifMetadata } from "../media/exif";
import { clusterCandidatesByDistance } from "../places/cluster";
import { reverseGeocodeCoordinates } from "../places/geocode";
import type { SyncAssetCandidate, SyncPipelineResult } from "./types";

export async function runSyncPipeline(
  source: SourceRecord,
  assets: SyncAssetCandidate[],
): Promise<SyncPipelineResult> {
  const normalized = assets.map((asset) => ({
    asset,
    exif: normalizeExifMetadata(asset.rawExif),
  }));

  const mappable = normalized.filter((item) => item.exif.hasCoordinates);
  const skippedAssets = normalized.length - mappable.length;

  const dedupeResult = dedupeAssets(
    mappable.map(({ asset, exif }) => ({
      id: asset.id,
      sourceType: asset.sourceType,
      providerId: asset.providerId,
      checksum: asset.checksum,
      takenAt: exif.takenAt ?? new Date().toISOString(),
      width: exif.width ?? 0,
      height: exif.height ?? 0,
    })),
  );

  const keptLookup = new Set(dedupeResult.kept.map((asset) => asset.id));
  const dedupedMappedAssets = mappable.filter((item) => keptLookup.has(item.asset.id));

  const clusters = clusterCandidatesByDistance(
    dedupedMappedAssets.map(({ asset, exif }) => ({
      id: asset.id,
      coordinates: exif.coordinates!,
      takenAt: exif.takenAt ?? new Date().toISOString(),
    })),
    150,
  );

  const groupedPlaces = await Promise.all(
    clusters.map(async (cluster, index) => {
      const geocode = await reverseGeocodeCoordinates(
        cluster.centroid.lat,
        cluster.centroid.lng,
      );

      return {
        id: `${source.id}-cluster-${index + 1}`,
        locationName: geocode.label,
        memberIds: cluster.members.map((member) => member.id),
      };
    }),
  );

  return {
    sourceId: source.id,
    createdAssets: dedupeResult.kept.length,
    dedupedAssets: dedupeResult.duplicates.length,
    mappedAssets: dedupedMappedAssets.length,
    skippedAssets,
    message: `Processed ${assets.length} candidates from ${source.name}.`,
    groupedPlaces,
  };
}
