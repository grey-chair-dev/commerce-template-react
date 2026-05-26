import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { buildApp } from "./app";

describe("buildApp", () => {
  let app = buildApp();

  beforeEach(async () => {
    app = buildApp();
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
  });

  it("serves the scaffolded memory map endpoints", async () => {
    const places = await app.inject({ method: "GET", url: "/api/places" });
    const timeline = await app.inject({ method: "GET", url: "/api/timeline" });
    const stats = await app.inject({ method: "GET", url: "/api/stats" });
    const delight = await app.inject({ method: "GET", url: "/api/delight" });

    expect(places.statusCode).toBe(200);
    expect(places.json().places.length).toBeGreaterThan(0);
    expect(timeline.statusCode).toBe(200);
    expect(timeline.json().events.length).toBeGreaterThan(0);
    expect(stats.statusCode).toBe(200);
    expect(stats.json().highlights.length).toBeGreaterThan(0);
    expect(delight.statusCode).toBe(200);
    expect(delight.json().exportOptions.length).toBeGreaterThan(0);
  });
});
