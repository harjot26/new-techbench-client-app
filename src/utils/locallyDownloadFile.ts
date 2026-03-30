import * as fileSystem from "expo-file-system/legacy";
import * as sharing from "expo-sharing";

const getFileNameFromUrl = (url: string) => {
  const clean = url.split("?")[0];
  const raw = clean.split("/").pop() || "file";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

export async function DownloadFile(url: string, mimeType?: string) {
  const fileName = getFileNameFromUrl(url);

  const baseDir = fileSystem.cacheDirectory || fileSystem.documentDirectory;
  if (!baseDir) throw new Error("No writable directory available");

  const localUri = baseDir + fileName;

  console.log("[DOWNLOAD] url:", url);
  console.log("[DOWNLOAD] localUri:", localUri);

  const res = await fileSystem.downloadAsync(url, localUri);

  console.log("[DOWNLOAD] status:", res.status);
  console.log("[DOWNLOAD] savedTo:", res.uri);

  if (res.status !== 200)
    throw new Error(`Download failed with status ${res.status}`);

  const canShare = await sharing.isAvailableAsync();
  if (canShare) {
    await sharing.shareAsync(res.uri, {
      mimeType: mimeType || "application/octet-stream",
      dialogTitle: "Save file",
    });
  }

  //   await sharing.shareAsync(res.uri, {
  //     mimeType: "application/pdf",
  //     dialogTitle: "Save file",
  //     UTI: "com.adobe.pdf",
  //   });

  return res.uri;
}
