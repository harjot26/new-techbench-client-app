import React from "react";
import { View, Text, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

const DAYS = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];
// const TIME_SLOTS = Array.from({ length: 12 }, (_, i) => `${i + 7}:00`);

const TIME_SLOTS = Array.from({ length: 12 }, (_, i) => {
  const hour = i + 7;
  return `${hour < 10 ? "0" + hour : hour}:00`;
});

// Example Data: Multiple meetings for Monday
const WEEK_DATA = {
  Mon: [
    { time: "07:00", id: "R#0001234" },
    { time: "09:00", id: "R#0005678" },
    { time: "11:00", id: "R#0009999" },
  ],
  Tue: [
    { time: "08:00", id: "R#0001234" },
    { time: "12:00", id: "R#0009999" },
  ],
  Wed: [
    { time: "07:00", id: "R#0001234" },
    { time: "08:00", id: "R#0001234" },
  ],
  Thur: [
    { time: "08:00", id: "R#0001234" },
    { time: "9:00", id: "R#0009999" },
  ],
  Fri: [
    { time: "07:00", id: "R#0001234" },
    { time: "08:00", id: "R#0001234" },
  ],
  Sat: [
    { time: "08:00", id: "R#0001234" },
    { time: "10:00", id: "R#0009999" },
  ],
  Sun: [
    { time: "07:00", id: "R#0001234" },
    { time: "08:00", id: "R#0001234" },
  ],
};

const WeekTimelineGrid = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white px-2"
    >
      {DAYS.map((day, dIdx) => (
        <View key={dIdx} className="flex-row border-b border-gray-100 h-40">
          {/* Vertical Day Label */}
          <View className="w-12 items-center justify-center border-r border-gray-100">
            <Text className="text-gray-500 text-[12px] font-bold">{day}</Text>
          </View>

          {/* Horizontal Scrollable Time Slots */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {TIME_SLOTS.map((time, tIdx) => {
                // Find if there is a meeting for this specific day and time slot
                const dayMeetings =
                  WEEK_DATA[day as keyof typeof WEEK_DATA] || [];
                const meeting = dayMeetings.find((m) => m.time === time);

                return (
                  <View
                    key={tIdx}
                    className="w-48 border-r border-gray-50 p-2 justify-center"
                  >
                    {meeting && (
                      <View className="bg-purple-50 border-t-4 border-Primary rounded-md p-3 h-32 justify-between w-[75%]">
                        <View className="flex-row justify-between items-center">
                          <Text className="text-[12px] text-Primary font-bold">
                            {meeting.time}
                          </Text>
                          <MaterialIcons
                            name="videocam"
                            size={16}
                            color={colors.primary}
                          />
                        </View>
                        <Text className="text-[13px] text-Primary font-semibold leading-5">
                          Meeting With{"\n"}Resources{"\n"}
                          {meeting.id}
                        </Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      ))}
    </ScrollView>
  );
};

export default WeekTimelineGrid;
