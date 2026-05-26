import type {
  SourceRecord,
  SyncResult,
} from "../../../../shared/contracts/sources";

import type { RawExifMetadata } from "../media/exif";

export type SyncAssetCandidate = {
  id: string;
  providerId: string;
  sourceType: SourceRecord["type"];
  checksum: string;
  imageUrl: string;
  thumbnailUrl: string;
  productUrl: string | null;
  caption: string | null;
  rawExif: RawExifMetadata;
};

export type PipelinePlace = {
  id: string;
  locationName: string;
  memberIds: string[];
};

export type SyncPipelineResult = SyncResult & {
  groupedPlaces: PipelinePlace[];
};

export interface SyncSourceAdapter {
  readonly type: SourceRecord["type"];
  sync(source: SourceRecord): Promise<SyncPipelineResult>;
}
