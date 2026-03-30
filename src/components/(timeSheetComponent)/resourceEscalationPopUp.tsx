import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Pressable,
  ScrollView,
  Alert,
  useWindowDimensions,
} from "react-native";
import { MaterialIcons, Feather, Ionicons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import {
  clientProcurementType,
  ResourceAvailable,
} from "@/src/interface/search.interface";
import {
  openLocalFiles,
  PickedFile,
  pickMultipleFiles,
} from "@/src/utils/filePicker";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";

const isImage = (mime?: string) => !!mime?.startsWith("image/");
const isPdf = (mime?: string) =>
  mime === "application/pdf" || mime?.includes("pdf");

const FileChip = ({
  file,
  onRemove,
}: {
  file: PickedFile;
  onRemove: () => void;
}) => {
  return (
    <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-2 mr-2 ">
      {isImage(file.mimeType) ? (
        <Image
          source={{ uri: file.uri }}
          style={{ width: 32, height: 32, borderRadius: 6 }}
        />
      ) : (
        <View className="w-8 h-8 items-center justify-center rounded-md bg-white">
          <Ionicons
            name={
              isPdf(file.mimeType)
                ? "document-text-outline"
                : "document-outline"
            }
            size={18}
            color={colors.primary}
          />
        </View>
      )}

      <View>
        <Text className="ml-2 max-w-[200px]" numberOfLines={1}>
          {isPdf(file.mimeType) && (
            <>
              <Text>{file.name}</Text>
            </>
          )}
        </Text>
        {/* <Text>{isPdf(file.mimeType) ? "PDF" : "File"}</Text> */}
      </View>

      <Pressable onPress={onRemove} className={`ml-2`}>
        <Ionicons name="close-circle" size={18} color="#888" />
      </Pressable>
    </View>
  );
};

const ResourceEscalationPopup = ({
  pocId,
  resourceId,
  onDismiss,
}: {
  pocId: number;
  resourceId: number;
  onDismiss: () => void;
}) => {
  console.log("OrderId: ", pocId);
  console.log("resourceId: ", resourceId);
  const { height } = useWindowDimensions();
  const SHEET_HEIGHT = Math.min(height * 0.7, 560);
  const [pickedFile, setPickedFile] = useState<PickedFile[]>(() => []);
  const [reason, setReason] = useState("");

  const handlePickFile = async () => {
    const file = await pickMultipleFiles();
    if (!file.length) return;

    {
      /** Avoid Duplicate */
    }
    setPickedFile((prev) => {
      const existing = new Set(prev.map((f: any) => f.uri));
      const merged = [...prev, ...file.filter((f) => !existing.has(f.uri))];
      return merged;
    });
  };

  const removeFile = (uri: string) => {
    setPickedFile((prev) => (prev ?? []).filter((f) => f.uri !== uri));
  };

  const handlePostEscalate = async () => {
    try {
      const payload = {
        conflict_details: {
          resource_id: resourceId,
          purchase_order_id: pocId,
        },
        type: "RESOURCE",
        category: "ESCALATION",
        comment_on_create: reason,
      };

      const formData = new FormData();

      formData.append("payload", JSON.stringify(payload));

      pickedFile.forEach((file) => {
        formData.append("file", {
          uri: file.uri,
          name: file.name,
          type: file.mimeType,
        } as any);
      });

      const res = await api.post(
        API_ROUTES.supportcenter.escalation.raise,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log("Escalating PO Res: ", res);
      Alert.alert("Successfully Escalated!!!");
      onDismiss();
    } catch (error) {
      formatError(error);
      console.log("Escalate Pop Up Error Response: ", error);
      Alert.alert("Error On Escalation!!!");
    }
  };

  return (
    <View
      className="bg-white rounded-t-3xl px-4 py-4 w-full"
      style={{ height: SHEET_HEIGHT }}
    >
      <View className={` flex-row justify-between items-center`}>
        <Text className="text-black-chineseBlack font-bold text-center text-lg mb-2">
          Resource Escalation
        </Text>

        <Text className="text-Primary text-center font-bold mb-2">
          (POC#{String(pocId).padStart(6, "0")})
        </Text>
      </View>

      <Text className="text-gray-500 text-sm mb-1">Resource ID</Text>
      <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-4">
        <MaterialIcons name="group" size={18} color="gray" />
        <Text className="ml-2 text-gray-400">
          R#{String(resourceId).padStart(6, "0")}
        </Text>
      </View>

      <Text className="text-gray-500 text-sm mb-1">Note</Text>
      <View className="flex-col border border-gray-200 rounded-lg px-3 py-2 h-fit max-h-64 mb-6">
        <View className={``}>
          {Array.isArray(pickedFile) && pickedFile.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {pickedFile?.map((file) => {
                return (
                  <FileChip
                    key={file.uri}
                    file={file}
                    onRemove={() => removeFile(file.uri)}
                  />
                );
              })}
            </ScrollView>
          )}
        </View>

        <View className="flex-row items-start mt-4 mb-4 px-2">
          <Feather
            name="file-text"
            size={18}
            color="gray"
            style={{ marginTop: 8 }}
          />
          <TextInput
            placeholder="Add Note For This Meeting"
            value={reason}
            onChangeText={setReason}
            multiline
            className="ml-2 flex-1 text-sm h-full"
            textAlignVertical="top"
          />

          <Pressable onPress={handlePickFile}>
            <Feather
              name="file-plus"
              size={18}
              color={"gray"}
              style={{ marginTop: 8 }}
            />
          </Pressable>
        </View>
      </View>

      <TouchableOpacity
        className="bg-Primary rounded-lg h-12 items-center justify-center"
        onPress={handlePostEscalate}
      >
        <Text className="text-white font-bold">Escalate</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResourceEscalationPopup;
