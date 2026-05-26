import type { DelightResponse } from "../../../../shared/contracts/delight";

export function getExportBlueprints(data: DelightResponse) {
  return data.exportOptions;
}
