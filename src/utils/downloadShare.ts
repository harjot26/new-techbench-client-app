import * as FileSystem from "expo-file-system/legacy";
// import * as Sharing from "expo-sharing";
import { Alert } from "react-native";
import { PreviewPdf } from "./previewPdf";

export const DownloadShare = async (url: string, fileName = "SOW.pdf") => {
  try {
    const fileUri = FileSystem.documentDirectory + fileName;

    const downloadFile = await FileSystem.downloadAsync(url, fileUri);

    // const canShare = await Sharing.isAvailableAsync();

    // if (!canShare) {
    //   Alert.alert("Downloaded", downloadFile.uri);
    //   return;
    // }

    // await Sharing.shareAsync(downloadFile.uri);
  } catch (error) {
    Alert.alert("Unable to Download File!!");
  }
};
