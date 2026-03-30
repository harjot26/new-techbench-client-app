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
  clientMainTimesheetsType,
  clientProcurementType,
  ResourceAvailable,
  TimesheetResourceMetaInfo,
} from "@/src/interface/search.interface";
import {
  openLocalFiles,
  PickedFile,
  pickMultipleFiles,
} from "@/src/utils/filePicker";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import image from "@/src/constants/image";
import { format } from "date-fns";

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

const TimesheetRaiseQueryPopup = ({
  weekTimesheet,
  resourceData,
  onDismiss,
}: {
  resourceData: TimesheetResourceMetaInfo;
  weekTimesheet: clientMainTimesheetsType;
  onDismiss: () => void;
}) => {
  //   console.log("OrderId: ", orderId);
  console.log("resourceId: ", resourceData);
  const { height } = useWindowDimensions();
  const SHEET_HEIGHT = Math.min(height * 1, 560);
  const [pickedFile, setPickedFile] = useState<PickedFile[]>(() => []);
  const [reason, setReason] = useState("");
  const [selectedIds, setSelectedIds] = useState<(number | null)[]>([]);

  const userImageUrl = resourceData?.[3];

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

  const toggelIds = (id: number | null) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handlePostEscalate = async () => {
    try {
      const payload = {
        conflict_details: {
          timesheet_ids: selectedIds,
          resource_id: weekTimesheet.resource_id,
        },
        type: "TIMESHEET",
        category: "QUERY",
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
        API_ROUTES.supportcenter.query.raise,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log("Raise Query PO Res: ", res);
      Alert.alert("Successfully Query Raised!!!");
      onDismiss();
    } catch (error) {
      formatError(error);
      console.log("Raise Query Pop Up Error Response: ", error);
      Alert.alert("Error On Raise Query!!!");
    }
  };

  return (
    <View
      className="bg-white rounded-t-3xl p-6 w-full"
      style={{ height: SHEET_HEIGHT }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          className={`flex flex-row border border-Gray-neutralGray rounded-xl px-2 py-2 w-[100%] mb-4 h-32. mt-2 items-center gap-1 `}
        >
          <View className={`relative w-[25%] bg-violet-300.`}>
            <Image
              source={userImageUrl ? { uri: userImageUrl } : image.userImage2}
              className={`w-20 h-20 rounded-full `}
            />

            {/* <TouchableOpacity
              className={`w-8 h-8 rounded-full border border-Gray-neutralGray bg-white absolute items-center justify-center -bottom-1 -right-1`}
            >
              <View
                className={`w-6 h-6 bg-Gray-neutralGray items-center justify-center rounded-full`}
              >
                <Feather name="edit-3" color={colors.primary} size={14} />
              </View>
            </TouchableOpacity> */}
          </View>

          {/** Name and Email Section */}
          <View className={`w-[50%] bg-lime-300.`}>
            <Text
              className={` ${getBoldPlatForm("bold")} text-base text-Gray-dustGray  `}
            >
              R#{String(weekTimesheet.resource_id).padStart(6, "0")}
            </Text>

            <Text
              className={`${getRegularPlatForm} text-sm text-Gray-dustGray`}
            >
              {resourceData[0]}
            </Text>
            <Text
              className={`${getRegularPlatForm} text-sm text-Gray-dustGray`}
            >
              {resourceData[1]}
            </Text>
          </View>

          <View
            className={`border border-Primary w-[25%] h-8 items-center justify-center rounded-md bg-red-300.`}
          >
            <Text
              className={`text-Primary`}
            >{`Week ${String(weekTimesheet.week_number).padStart(2, "0")}`}</Text>
          </View>
        </View>

        {/** Timesheet Data:  */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          className="max-h-[80vh]"
        >
          {weekTimesheet.timesheet.map((ts, index) => {
            const checked = selectedIds.includes(ts.id);
            return (
              <View
                key={index}
                className="flex-row justify-between items-center border border-gray-200 rounded-xl p-3 mb-3"
              >
                <Pressable onPress={() => toggelIds(ts.id)}>
                  <MaterialIcons
                    name={checked ? "check-box" : "check-box-outline-blank"}
                    size={24}
                    color={checked ? colors.primary : colors.Gray.ashShadeGray}
                  />
                </Pressable>

                <View className="flex-1">
                  <Text className="font-bold text-black-chineseBlack">
                    {format(ts.date, "EEEE")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">Worked Day</Text>

                  <Text className="font-bold mt-1">
                    {String(ts.hours).padStart(2, "0")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">
                    Worked Hours
                  </Text>
                </View>

                <View className="flex-1 items-center">
                  <Text className="font-bold text-black-chineseBlack">
                    {format(ts.date, "dd-MM-yyyy")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">
                    Worked Date
                  </Text>

                  {ts.approve === true ? (
                    <View className="rounded-3xl px-4 h-8 items-center justify-center bg-green-veryLightGreen">
                      <Text className={`text-green-green`}>Approved</Text>
                    </View>
                  ) : ts.approve === false ? (
                    <View className="rounded-3xl px-4 h-8 items-center justify-center bg-red-veryLightRed">
                      <Text className={`text-red-red`}>Rejected</Text>
                    </View>
                  ) : (
                    <View className="rounded-3xl px-4 h-8 items-center justify-center bg-yellow-100">
                      <Text className={`text-yellow-600`}>Pending</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>

        <Text className="text-gray-500 text-sm mb-1">Reason</Text>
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
          <Text className="text-white font-bold">Raise Query</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default TimesheetRaiseQueryPopup;
