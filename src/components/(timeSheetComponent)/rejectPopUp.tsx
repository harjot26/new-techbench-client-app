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

const RejectPopUp = ({
  id,
  resourceId,
  onDismiss,
  onConfirm,
}: {
  id: number;
  resourceId: number;
  onDismiss: () => void;
  onConfirm: (reason: string) => Promise<void> | void;
}) => {
  console.log("TimeSheet Id: ", id);
  console.log("resource Id: ", resourceId);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReject = async () => {
    // try {
    //   const payLoad = {
    //     id: [id],
    //     approve: status,
    //     client_note: reason,
    //   };
    //   const res = await api.put(API_ROUTES.timesheets.put, payLoad);

    //   console.log("Approved and Reject Put Method: ", res);
    //   Alert.alert("Successfully Approved!!!");
    //   onDismiss();
    // } catch (error) {
    //   formatError(error);
    //   console.log("ApproveAndRejectError: ", formatError);
    // }

    try {
      setLoading(true);
      await onConfirm(reason);
      onDismiss();
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="bg-white rounded-t-3xl p-6 w-full">
      <Text className="text-Primary font-bold text-center text-lg mb-2">
        Reject Timesheet
      </Text>
      <Text className="text-center font-bold mb-4">
        Are you sure want to reject this timesheet?
      </Text>

      <Text className="text-gray-500 text-sm mb-1">Resource ID</Text>
      <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-4">
        <MaterialIcons name="group" size={18} color="gray" />
        <Text className="ml-2 text-gray-400">
          R#{String(resourceId).padStart(6, "0")}
        </Text>
      </View>

      <Text className="text-gray-500 text-sm mb-1">Reason</Text>
      <View className="flex-col border border-gray-200 rounded-lg px-3 py-2 h-fit max-h-64 mb-6">
        <View className="flex-row items-start mt-4 mb-4 px-2">
          <Feather
            name="file-text"
            size={18}
            color="gray"
            style={{ marginTop: 8 }}
          />
          <TextInput
            placeholder="Enter Reason for the resource"
            value={reason}
            onChangeText={setReason}
            multiline
            className="ml-2 flex-1 text-sm h-full"
            textAlignVertical="top"
          />
        </View>
      </View>

      <TouchableOpacity
        className="bg-Primary rounded-lg h-12 items-center justify-center"
        onPress={handleReject}
        disabled={loading}
      >
        <Text className="text-white font-bold">
          {loading ? "Rejecting..." : "Reject"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RejectPopUp;
