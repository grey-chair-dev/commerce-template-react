import type { DelightResponse } from "../../../shared/contracts/delight";
import type { PlaceDetail, PlacesResponse } from "../../../shared/contracts/places";
import type { SourceRecord } from "../../../shared/contracts/sources";
import type { TimelineResponse } from "../../../shared/contracts/timeline";

import { buildRelationshipStats } from "../services/story/stats";
import { buildTimelineEvents } from "../services/story/timeline";

const image = (seed: string) => `https://picsum.photos/seed/${seed}/1200/900`;

export const placeDetails: PlaceDetail[] = [
  {
    id: "dupont-circle",
    slug: "dupont-circle",
    title: "Dupont Circle",
    locationName: "Washington, DC",
    centroid: { lat: 38.9096, lng: -77.0434 },
    firstVisit: "2023-11-10T15:00:00.000Z",
    lastVisit: "2024-03-28T13:00:00.000Z",
    visitCount: 2,
    photoCount: 23,
    dateRange: {
      start: "2023-11-10T15:00:00.000Z",
      end: "2024-03-28T13:00:00.000Z",
    },
    highlightImageUrl: image("dupont"),
    tags: ["city", "walks", "dc"],
    summary: "A repeat stop for city walks, coffee, and one of your earliest DC weekends together.",
    revisitStory: "Started as a first-weekend memory and turned into a place you keep finding your way back to.",
    visits: [
      {
        id: "dupont-1",
        title: "First DC weekend",
        dateRange: {
          start: "2023-11-10T15:00:00.000Z",
          end: "2023-11-12T18:00:00.000Z",
        },
        photoCount: 15,
        summary: "Your first full weekend downtown together.",
        season: "Fall",
      },
      {
        id: "dupont-2",
        title: "Cherry blossom walk",
        dateRange: {
          start: "2024-03-28T10:00:00.000Z",
          end: "2024-03-28T13:00:00.000Z",
        },
        photoCount: 8,
        summary: "Spring sunlight, coffee, and a slower afternoon.",
        season: "Spring",
      },
    ],
    assets: [
      {
        id: "dupont-asset-1",
        providerId: "drive-dupont-1",
        sourceType: "googleDrive",
        imageUrl: image("dupont-1"),
        thumbnailUrl: image("dupont-thumb-1"),
        takenAt: "2023-11-10T16:00:00.000Z",
        caption: "First DC weekend",
        productUrl: null,
        coordinates: { lat: 38.9096, lng: -77.0434 },
      },
      {
        id: "dupont-asset-2",
        providerId: "picker-dupont-2",
        sourceType: "googlePhotosPicker",
        imageUrl: image("dupont-2"),
        thumbnailUrl: image("dupont-thumb-2"),
        takenAt: "2024-03-28T12:00:00.000Z",
        caption: "Spring walk",
        productUrl: "https://photos.google.com/",
        coordinates: { lat: 38.9097, lng: -77.0432 },
      },
    ],
  },
  {
    id: "georgetown-waterfront",
    slug: "georgetown-waterfront",
    title: "Georgetown Waterfront",
    locationName: "Washington, DC",
    centroid: { lat: 38.9037, lng: -77.0628 },
    firstVisit: "2024-05-01T17:00:00.000Z",
    lastVisit: "2024-05-01T19:00:00.000Z",
    visitCount: 1,
    photoCount: 12,
    dateRange: {
      start: "2024-05-01T17:00:00.000Z",
      end: "2024-05-01T19:00:00.000Z",
    },
    highlightImageUrl: image("georgetown"),
    tags: ["waterfront", "sunset"],
    summary: "A sunset-heavy memory stack with enough photos to feel like a mini trip.",
    revisitStory: "This pin marks a single visit for now, but it is shaped like a future favorite.",
    visits: [
      {
        id: "georgetown-1",
        title: "Waterfront sunset",
        dateRange: {
          start: "2024-05-01T17:00:00.000Z",
          end: "2024-05-01T19:00:00.000Z",
        },
        photoCount: 12,
        summary: "Golden hour by the river.",
        season: "Spring",
      },
    ],
    assets: [
      {
        id: "georgetown-asset-1",
        providerId: "upload-georgetown-1",
        sourceType: "directUpload",
        imageUrl: image("georgetown-1"),
        thumbnailUrl: image("georgetown-thumb-1"),
        takenAt: "2024-05-01T17:30:00.000Z",
        caption: "Golden hour",
        productUrl: null,
        coordinates: { lat: 38.9037, lng: -77.0628 },
      },
    ],
  },
  {
    id: "prague-old-town",
    slug: "prague-old-town",
    title: "Prague Old Town",
    locationName: "Prague, Czech Republic",
    centroid: { lat: 50.0875, lng: 14.4213 },
    firstVisit: "2024-01-10T10:00:00.000Z",
    lastVisit: "2024-01-14T10:00:00.000Z",
    visitCount: 1,
    photoCount: 11,
    dateRange: {
      start: "2024-01-10T10:00:00.000Z",
      end: "2024-01-14T10:00:00.000Z",
    },
    highlightImageUrl: image("prague"),
    tags: ["trip", "international"],
    summary: "A trip-sized cluster that should later feed recap and export features.",
    revisitStory: "This pin anchors the first larger travel chapter in the timeline.",
    visits: [
      {
        id: "prague-1",
        title: "Prague trip",
        dateRange: {
          start: "2024-01-10T10:00:00.000Z",
          end: "2024-01-14T10:00:00.000Z",
        },
        photoCount: 11,
        summary: "A winter trip with enough density to behave like a trip milestone.",
        season: "Winter",
      },
    ],
    assets: [
      {
        id: "prague-asset-1",
        providerId: "drive-prague-1",
        sourceType: "googleDrive",
        imageUrl: image("prague-1"),
        thumbnailUrl: image("prague-thumb-1"),
        takenAt: "2024-01-10T11:00:00.000Z",
        caption: "Old Town morning",
        productUrl: "https://photos.google.com/",
        coordinates: { lat: 50.0875, lng: 14.4213 },
      },
    ],
  },
];

export const placesResponse: PlacesResponse = {
  places: placeDetails.map(({ assets, summary, revisitStory, visits, ...place }) => place),
  stats: {
    totalPlaces: placeDetails.length,
    totalPhotos: placeDetails.reduce((sum, place) => sum + place.photoCount, 0),
    totalVisits: placeDetails.reduce((sum, place) => sum + place.visitCount, 0),
  },
};

export const timelineResponse: TimelineResponse = {
  events: buildTimelineEvents(
    placeDetails.map((place) => ({
      id: place.id,
      title: place.title,
      visits: place.visits,
      highlightImageUrl: place.highlightImageUrl,
    })),
  ),
  years: [2023, 2024],
};

export const statsResponse = buildRelationshipStats(
  placeDetails.map((place) => ({
    id: place.id,
    title: place.title,
    photoCount: place.photoCount,
    visitCount: place.visitCount,
    firstVisit: place.firstVisit,
    lastVisit: place.lastVisit,
    locationName: place.locationName,
  })),
);

export const sourceRecords: SourceRecord[] = [
  {
    id: "source-drive",
    name: "Shared originals folder",
    type: "googleDrive",
    status: "succeeded",
    description: "Primary EXIF-capable source for pin generation.",
    linkedAt: "2024-05-01T10:00:00.000Z",
    lastSyncedAt: "2024-05-26T15:00:00.000Z",
  },
  {
    id: "source-picker",
    name: "Google Photos picker session",
    type: "googlePhotosPicker",
    status: "idle",
    description: "Optional enrichment source for captions and link-out.",
    linkedAt: "2024-05-02T10:00:00.000Z",
    lastSyncedAt: null,
  },
];

export const delightResponse: DelightResponse = {
  notifications: [
    {
      id: "anniversary-memory",
      title: "One year ago today",
      body: "Resurface the first place visited on the same date.",
      triggerType: "anniversary",
      enabled: false,
    },
  ],
  journals: [
    {
      id: "journal-1",
      placeId: "dupont-circle",
      title: "What made this place stick",
      content: "A future journal scaffold for notes, captions, and voice memos.",
      createdAt: "2024-05-26T15:00:00.000Z",
    },
  ],
  recaps: [
    {
      id: "recap-year-1",
      title: "Year one recap",
      summary: "Use trip, revisit, and photo density data to generate a yearly story.",
      status: "planned",
    },
  ],
  exportOptions: [
    {
      id: "poster-export",
      title: "Relationship poster",
      description: "Generate a print-ready map poster from places and milestone copy.",
      format: "poster",
    },
    {
      id: "timeline-book",
      title: "Photo book timeline",
      description: "Bundle timeline chapters into a printable photo book flow.",
      format: "photoBook",
    },
  ],
};
