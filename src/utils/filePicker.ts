import * as DocumentPicker from "expo-document-picker";

export type PickedFile = DocumentPicker.DocumentPickerAsset;

export const openLocalFiles = async (): Promise<PickedFile[]> => {
  const result = await DocumentPicker.getDocumentAsync({
    multiple: false,
    copyToCacheDirectory: true,
    type: "*/*", // or restrict types
  });

  if (result.canceled) return [];

  // const files = result.assets;

  // console.log("Files:", files);

  return result.assets ?? [];
};

export const pickSingleFile = async (): Promise<PickedFile | null> => {
  const files = await openLocalFiles();
  return files[0] ?? null;
};

export const pickMultipleFiles = async (): Promise<PickedFile[]> => {
  const result = await DocumentPicker.getDocumentAsync({
    multiple: true,
    copyToCacheDirectory: true,
    type: "*/*", // or restrict types
  });

  if (result.canceled) return [];

  return result.assets ?? [];
};

// import * as DocumentPicker from "expo-document-picker";

// export const openLocalFiles = async () => {
//   const result = await DocumentPicker.getDocumentAsync({
//     multiple: false,
//     copyToCacheDirectory: true,
//     type: "*/*", // or restrict types
//   });

//   if (result.canceled) return [];

//   const files = result.assets;

//   console.log("Files:", files);

//   return files;
// };
