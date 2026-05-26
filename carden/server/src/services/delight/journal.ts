import type { DelightResponse } from "../../../../shared/contracts/delight";

export function getJournalBlueprints(data: DelightResponse) {
  return data.journals;
}
