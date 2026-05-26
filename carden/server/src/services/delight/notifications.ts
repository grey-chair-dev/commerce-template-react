import type { DelightResponse } from "../../../../shared/contracts/delight";

export function getNotificationBlueprints(data: DelightResponse) {
  return data.notifications;
}
