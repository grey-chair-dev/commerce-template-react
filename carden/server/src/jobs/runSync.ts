import { memoryStore } from "../lib/store";
import { GoogleDriveSourceAdapter } from "../services/sync/driveSource";
import { GooglePhotosPickerSourceAdapter } from "../services/sync/photosPickerSource";

async function runSyncJob() {
  const sources = memoryStore.listSources();
  const driveAdapter = new GoogleDriveSourceAdapter();
  const pickerAdapter = new GooglePhotosPickerSourceAdapter();

  for (const source of sources) {
    const result = await (async () => {
      switch (source.type) {
        case "googleDrive":
          return driveAdapter.sync(source);
        case "googlePhotosPicker":
          return pickerAdapter.sync(source);
        case "directUpload":
          return {
            sourceId: source.id,
            createdAssets: 1,
            dedupedAssets: 0,
            mappedAssets: 1,
            skippedAssets: 0,
            message: "Direct upload sync placeholder completed.",
          };
      }
    })();

    memoryStore.recordSync(result);
    console.log(
      `[sync] ${source.name}: +${result.createdAssets} created, ${result.mappedAssets} mapped`,
    );
  }
}

runSyncJob().catch((error) => {
  console.error(error);
  process.exit(1);
});
