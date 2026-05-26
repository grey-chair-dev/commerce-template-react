import { useQuery } from "@tanstack/react-query";

import type { PlaceDetail } from "@shared/contracts/places";

import { api } from "../../lib/api";

export function usePlaceDetail(placeId: string | null) {
  return useQuery({
    enabled: Boolean(placeId),
    queryKey: ["place-detail", placeId],
    queryFn: () => api.get<PlaceDetail>(`/api/places/${placeId}`),
  });
}
