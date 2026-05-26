# UI Migration Notes

The scaffold is intentionally route-first.

## Route mapping

- `web/src/features/auth/LoginPage.tsx` ← `ui-static/login.html`
- `web/src/features/map/MapPage.tsx` ← `ui-static/map.html`
- memory detail panel inside `MapPage.tsx` ← `ui-static/memory-detail.html`
- `web/src/features/timeline/TimelinePage.tsx` ← `ui-static/timeline.html`
- `web/src/features/settings/SourcesPage.tsx` ← `ui-static/sources.html`

## Binding sequence

1. Paste static markup into the matching route container.
2. Move CSS and assets unchanged.
3. Replace hardcoded strings with values from the hooks and API responses.
4. Extract smaller components only after the route works end-to-end.

## Stable backend payloads

- `GET /api/places`
- `GET /api/places/:placeId`
- `GET /api/timeline`
- `GET /api/stats`
- `GET /api/sources`
- `POST /api/sources/:sourceId/sync`
