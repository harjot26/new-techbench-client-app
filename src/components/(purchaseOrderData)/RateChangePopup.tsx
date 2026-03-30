import { View, Text, TouchableOpacity, TextInput } from "react-native";
import React from "react";
// import { TextInput } from "react-native-gesture-handler";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

export const RateChangePopup = ({ orderId, onDismiss }: any) => (
  <View className="bg-white rounded-t-3xl p-6 w-full">
    <Text className="text-Primary font-bold text-center text-lg mb-2">
      Rate Change
    </Text>
    <Text className="text-center font-bold mb-6">
      Purchase Order Details <Text className="text-Primary">({orderId})</Text>
    </Text>

    <Text className="text-gray-500 text-xs mb-1">New Rate/Hour</Text>
    <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-4">
      <TextInput placeholder="23/09/2026" className="flex-1 text-sm" />
      <MaterialIcons name="edit" size={18} color={colors.primary} />
    </View>

    <Text className="text-gray-500 text-xs mb-1">Effective From</Text>
    <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-4">
      <TextInput placeholder="23/09/2026" className="flex-1 text-sm" />
      <MaterialIcons name="calendar-today" size={18} color={colors.primary} />
    </View>

    <View className="h-24 border border-gray-200 rounded-lg px-3 py-2 mb-6">
      <TextInput placeholder="Reason" multiline textAlignVertical="top" />
    </View>

    {/* Footer Warning */}
    <Text className="text-[10px] text-gray-500 mb-4 px-1">
      <Text className="text-red-500">*</Text> Request after{" "}
      <Text className="text-Primary font-bold">11 months</Text>, effective after{" "}
      <Text className="text-Primary font-bold">1 months</Text>
    </Text>

    <TouchableOpacity
      className="bg-Primary rounded-lg h-12 items-center justify-center"
      onPress={onDismiss}
    >
      <Text className="text-white font-bold">Update</Text>
    </TouchableOpacity>
  </View>
);

export default RateChangePopup;
