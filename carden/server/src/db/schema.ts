import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  googleId: text("google_id").notNull().unique(),
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("owner"),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
});

export const sourcesTable = pgTable("sources", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => usersTable.id),
  type: text("type").notNull(),
  name: text("name").notNull(),
  status: text("status").notNull().default("idle"),
  config: jsonb("config").notNull().default({}),
  linkedAt: timestamp("linked_at", { withTimezone: true }).notNull(),
  lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
});

export const albumsTable = pgTable("albums", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: uuid("source_id")
    .notNull()
    .references(() => sourcesTable.id),
  providerAlbumId: text("provider_album_id"),
  name: text("name").notNull(),
});

export const assetsTable = pgTable("assets", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: uuid("source_id")
    .notNull()
    .references(() => sourcesTable.id),
  albumId: uuid("album_id").references(() => albumsTable.id),
  providerId: text("provider_id").notNull(),
  checksum: text("checksum"),
  imageUrl: text("image_url").notNull(),
  thumbnailUrl: text("thumbnail_url").notNull(),
  productUrl: text("product_url"),
  caption: text("caption"),
  takenAt: timestamp("taken_at", { withTimezone: true }).notNull(),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  width: integer("width"),
  height: integer("height"),
});

export const assetExifTable = pgTable("asset_exif", {
  id: uuid("id").primaryKey().defaultRandom(),
  assetId: uuid("asset_id")
    .notNull()
    .references(() => assetsTable.id),
  rawPayload: jsonb("raw_payload").notNull(),
  hasCoordinates: boolean("has_coordinates").notNull().default(false),
});

export const placesTable = pgTable("places", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  locationName: text("location_name").notNull(),
  centroidLat: doublePrecision("centroid_lat").notNull(),
  centroidLng: doublePrecision("centroid_lng").notNull(),
  firstVisit: timestamp("first_visit", { withTimezone: true }).notNull(),
  lastVisit: timestamp("last_visit", { withTimezone: true }).notNull(),
  visitCount: integer("visit_count").notNull().default(0),
  photoCount: integer("photo_count").notNull().default(0),
});

export const placeVisitsTable = pgTable("place_visits", {
  id: uuid("id").primaryKey().defaultRandom(),
  placeId: uuid("place_id")
    .notNull()
    .references(() => placesTable.id),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  season: text("season"),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  photoCount: integer("photo_count").notNull().default(0),
});

export const placeAssetsTable = pgTable("place_assets", {
  id: uuid("id").primaryKey().defaultRandom(),
  placeId: uuid("place_id")
    .notNull()
    .references(() => placesTable.id),
  assetId: uuid("asset_id")
    .notNull()
    .references(() => assetsTable.id),
});

export const syncRunsTable = pgTable("sync_runs", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceId: uuid("source_id")
    .notNull()
    .references(() => sourcesTable.id),
  status: text("status").notNull(),
  createdAssets: integer("created_assets").notNull().default(0),
  dedupedAssets: integer("deduped_assets").notNull().default(0),
  mappedAssets: integer("mapped_assets").notNull().default(0),
  skippedAssets: integer("skipped_assets").notNull().default(0),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
});
