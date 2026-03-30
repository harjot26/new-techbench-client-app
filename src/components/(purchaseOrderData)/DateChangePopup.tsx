import { View, Text, TouchableOpacity, TextInput } from "react-native";
import React from "react";
// import { TextInput } from "react-native-gesture-handler";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

export const DateChangePopup = ({ orderId, onDismiss }: any) => (
  <View className="bg-white rounded-t-3xl  p-6 w-full border border-Gray-neutralGray">
    <Text className="text-Primary font-bold text-center text-lg mb-2">
      Date Change
    </Text>
    <Text className="text-center font-bold mb-6">
      Purchase Order Details <Text className="text-Primary">({orderId})</Text>
    </Text>

    <Text className="text-gray-500 text-xs mb-1">New End Date</Text>
    <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-4">
      <TextInput placeholder="23/09/2026" className="flex-1 text-sm" />
      <MaterialIcons name="calendar-today" size={18} color={colors.primary} />
    </View>

    <Text className="text-gray-500 text-xs mb-1">Reason</Text>
    <View className="flex-row items-start border border-gray-200 rounded-lg px-3 py-2 h-28 mb-6">
      <Feather
        name="file-text"
        size={18}
        color="gray"
        style={{ marginTop: 4 }}
      />
      <TextInput
        placeholder="Add Note For This Meeting"
        multiline
        className="ml-2 flex-1 text-sm"
        textAlignVertical="top"
      />
    </View>

    {/* Footer Warning */}
    <Text className="text-[10px] text-gray-500 mb-4 px-1">
      <Text className="text-red-500">*</Text> After{" "}
      <Text className="text-Primary font-bold">2 months</Text> and PO valid for
      at least <Text className="text-Primary font-bold">30 more days</Text>
    </Text>

    <TouchableOpacity
      className="bg-Primary rounded-lg h-12 items-center justify-center"
      onPress={onDismiss}
    >
      <Text className="text-white font-bold">Update</Text>
    </TouchableOpacity>
  </View>
);

export default DateChangePopup;
