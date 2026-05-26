import type { DelightResponse } from "../../../../shared/contracts/delight";

export function getRecapBlueprints(data: DelightResponse) {
  return data.recaps;
}
