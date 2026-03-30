import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

const CalendarHeader = ({
  onOpenSidebar,
  viewMode,
  setViewMode,
  onOpenCalendarPicker,
  formattedDate,
}: any) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleView = (mode: any) => {
    setViewMode(mode);
    setShowDropdown(false);
  };

  return (
    <View className="z-50">
      <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={onOpenSidebar}>
            <MaterialIcons name="menu" size={24} color="#555" />
          </TouchableOpacity>

          <Text className="text-lg font-bold text-gray-800">
            {viewMode === "Day" ? formattedDate : formattedDate}
          </Text>

          {/* Restored Calendar Icon */}
          <TouchableOpacity onPress={onOpenCalendarPicker} className="ml-1">
            <MaterialIcons
              name="calendar-today"
              size={18}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center gap-4">
          <TouchableOpacity className="bg-gray-100 p-2 rounded-full">
            <Ionicons name="search" size={20} color="#555" />
          </TouchableOpacity>

          <View className="relative">
            <TouchableOpacity
              onPress={() => setShowDropdown(!showDropdown)}
              className="bg-Primary flex-row items-center px-4 py-1.5 rounded-md"
            >
              <Text className="text-white font-medium mr-1">{viewMode}</Text>
              <MaterialIcons
                name="keyboard-arrow-down"
                size={20}
                color="white"
              />
            </TouchableOpacity>

            {showDropdown && (
              <View className="absolute top-10 right-0 w-32 bg-white border border-gray-100 rounded-md shadow-lg z-50">
                {["Day", "Week", "Month", "Year"].map((mode) => (
                  <TouchableOpacity
                    key={mode}
                    onPress={() => toggleView(mode)}
                    className={`p-3 ${viewMode === mode ? "bg-purple-50" : ""}`}
                  >
                    <Text
                      className={
                        viewMode === mode
                          ? "text-Primary font-bold"
                          : "text-gray-700"
                      }
                    >
                      {mode}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default CalendarHeader;
