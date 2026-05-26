export const webConfig = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ??
    "http://localhost:3001",
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN ?? "",
};
