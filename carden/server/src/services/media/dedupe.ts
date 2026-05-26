import type { SourceType } from "../../../../shared/contracts/common";

export type DedupeCandidate = {
  id: string;
  sourceType: SourceType;
  providerId: string;
  checksum: string;
  takenAt: string;
  width: number;
  height: number;
};

export type DedupeResult = {
  kept: DedupeCandidate[];
  duplicates: DedupeCandidate[];
};

function buildIdentityKeys(asset: DedupeCandidate) {
  return [
    `${asset.sourceType}:${asset.providerId}`,
    `checksum:${asset.checksum}`,
    `timestamp:${asset.takenAt}:${asset.width}x${asset.height}`,
  ];
}

export function dedupeAssets(assets: DedupeCandidate[]): DedupeResult {
  const seenKeys = new Set<string>();
  const kept: DedupeCandidate[] = [];
  const duplicates: DedupeCandidate[] = [];

  for (const asset of assets) {
    const keys = buildIdentityKeys(asset);
    const isDuplicate = keys.some((key) => seenKeys.has(key));

    if (isDuplicate) {
      duplicates.push(asset);
      continue;
    }

    keys.forEach((key) => seenKeys.add(key));
    kept.push(asset);
  }

  return { kept, duplicates };
}
