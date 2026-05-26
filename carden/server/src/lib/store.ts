import { randomUUID } from "node:crypto";

import type { DelightResponse } from "../../../shared/contracts/delight";
import type { PlaceDetail, PlacesResponse } from "../../../shared/contracts/places";
import type {
  SourceConnectRequest,
  SourceRecord,
  SyncResult,
} from "../../../shared/contracts/sources";
import type { StatsResponse } from "../../../shared/contracts/stats";
import type { TimelineResponse } from "../../../shared/contracts/timeline";

import {
  delightResponse,
  placeDetails,
  placesResponse,
  sourceRecords,
  statsResponse,
  timelineResponse,
} from "./sampleData";

export class MemoryStore {
  private placeDetails: PlaceDetail[] = structuredClone(placeDetails);
  private placesResponse: PlacesResponse = structuredClone(placesResponse);
  private timelineResponse: TimelineResponse = structuredClone(timelineResponse);
  private statsResponse: StatsResponse = structuredClone(statsResponse);
  private sources: SourceRecord[] = structuredClone(sourceRecords);
  private delightResponse: DelightResponse = structuredClone(delightResponse);
  private latestSyncs = new Map<string, SyncResult>();

  getPlaces() {
    return this.placesResponse;
  }

  getPlace(placeId: string) {
    return this.placeDetails.find((place) => place.id === placeId) ?? null;
  }

  getTimeline() {
    return this.timelineResponse;
  }

  getStats() {
    return this.statsResponse;
  }

  getDelight() {
    return this.delightResponse;
  }

  listSources() {
    return this.sources;
  }

  connectSource(input: SourceConnectRequest) {
    const source: SourceRecord = {
      id: randomUUID(),
      name: input.name,
      type: input.type,
      status: "idle",
      description:
        input.notes ??
        (input.type === "googleDrive"
          ? "Primary EXIF-preserving source."
          : input.type === "directUpload"
            ? "Fallback manual import source."
            : "Picker enrichment source."),
      linkedAt: new Date().toISOString(),
      lastSyncedAt: null,
    };

    this.sources.unshift(source);
    return source;
  }

  recordSync(result: SyncResult) {
    this.latestSyncs.set(result.sourceId, result);
    this.sources = this.sources.map((source) =>
      source.id === result.sourceId
        ? {
            ...source,
            status: "succeeded",
            lastSyncedAt: new Date().toISOString(),
          }
        : source,
    );
  }

  getLastSync(sourceId: string) {
    return this.latestSyncs.get(sourceId) ?? null;
  }
}

export const memoryStore = new MemoryStore();
