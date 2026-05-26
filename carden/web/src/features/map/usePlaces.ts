import { useQuery } from "@tanstack/react-query";

import type { PlacesResponse } from "@shared/contracts/places";

import { api } from "../../lib/api";

export function usePlaces() {
  return useQuery({
    queryKey: ["places"],
    queryFn: () => api.get<PlacesResponse>("/api/places"),
  });
}
