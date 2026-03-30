import React from "react";
import { View, Text, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

// Mock Data for Day Events
const DAY_EVENTS = [
  { time: "01:00", title: "Meeting With Resources R#0001234", id: 1 },
  { time: "02:00", title: "Meeting With Resources R#0001234", id: 2 },
  { time: "03:00", title: "Meeting With Resources R#0001234", id: 3 },
  { time: "05:00", title: "Meeting With Resources R#0001234", id: 4 },
];

const HOURS = [
  "00:00",
  "01:00",
  "02:00",
  "03:00",
  "04:00",
  "05:00",
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
];

const TimelineGrid = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white"
    >
      {HOURS.map((time, index) => {
        // Check if an event exists for this specific hour
        const event = DAY_EVENTS.find((e) => e.time === time);

        return (
          <View key={index} className="flex-row h-20 border-b border-gray-100">
            {/* Time Label Column */}
            <View className="w-16 items-center justify-start pt-2">
              <Text className="text-gray-400 text-[10px] font-bold">
                {time}
              </Text>
            </View>

            {/* Main Grid Area */}
            <View className="flex-1 border-l border-gray-100 relative justify-center px-2">
              {event && (
                <View
                  className="bg-purple-100 border-l-4 border-Primary p-2 rounded-r-md flex-row justify-between items-center"
                  style={{ height: "80%" }}
                >
                  <Text
                    className="text-[10px] text-Primary font-medium flex-1 mr-2"
                    numberOfLines={2}
                  >
                    {event.title}
                  </Text>
                  <View className="flex-row items-center">
                    <Text className="text-[9px] text-Primary font-bold mr-1">
                      {event.time}
                    </Text>
                    <MaterialIcons
                      name="videocam"
                      size={12}
                      color={colors.primary}
                    />
                  </View>
                </View>
              )}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

export default TimelineGrid;
