import * as WebBrowser from "expo-web-browser";

export const PreviewPdf = async (url: string) => {
  await WebBrowser.openBrowserAsync(url);
};
