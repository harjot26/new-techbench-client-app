import React from "react";
import { View, Text, Dimensions, ScrollView, Image } from "react-native";
import { Calendar } from "react-native-calendars";
import { colors } from "@/src/constants/colors";
import { MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// Set this to an empty array [] to test the "No events" design
const UPCOMING_EVENTS = [
  {
    day: "Today",
    events: ["R#0001234", "R#0001234", "R#0001234", "R#0001234"],
    time: "08:00",
  },
  {
    day: "Tomorrow",
    events: ["R#0001234", "R#0001234", "R#0001234"],
    time: "08:00",
  },
];

const CalendarSidebar = ({ onClose }: { onClose: () => void }) => {
  return (
    <View
      className="absolute top-0 left-0 bottom-0 bg-white z-50 shadow-2xl"
      style={{ width: width * 0.75 }}
    >
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <View className="p-4">
          <Text className="text-xl font-bold mb-4">January</Text>

          <Calendar
            theme={{
              selectedDayBackgroundColor: colors.primary,
              todayTextColor: colors.primary,
              arrowColor: colors.primary,
              textDayFontSize: 12,
              textMonthFontSize: 14,
              textDayHeaderFontSize: 12,
            }}
            enableSwipeMonths={true}
          />

          <View className="mt-6">
            <Text className="text-gray-800 font-bold mb-4">
              Upcoming events
            </Text>

            {/* CONDITIONAL RENDERING LOGIC */}
            {UPCOMING_EVENTS.length > 0 ? (
              UPCOMING_EVENTS.map((group, idx) => (
                <View key={idx} className="mb-4">
                  <View className="flex-row items-center mb-2">
                    <Image
                      source={{
                        uri: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png",
                      }}
                      className="w-4 h-4 mr-2"
                    />
                    <Text className="text-gray-500 font-bold text-xs">
                      {group.day}
                    </Text>
                  </View>

                  {group.events.map((resId, eIdx) => (
                    <View
                      key={eIdx}
                      className="flex-row justify-between items-center border border-purple-200 rounded-lg p-2 mb-2 bg-white"
                    >
                      <Text className="text-[10px] text-gray-700">
                        Meeting with{" "}
                        <Text className="text-Primary font-bold">{resId}</Text>
                      </Text>
                      <Text className="text-[10px] text-gray-400 font-bold">
                        {group.time}
                      </Text>
                    </View>
                  ))}
                </View>
              ))
            ) : (
              /* NO UPCOMING EVENTS DESIGN */
              <View className="items-center justify-center py-10">
                <MaterialIcons
                  name="celebration"
                  size={64}
                  color={colors.primary}
                />
                <Text className="text-gray-300 text-center mt-2 font-medium">
                  No upcoming events
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default CalendarSidebar;
