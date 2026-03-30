import React from "react";
import { View, Text, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// 1. Define your padding (px-4 = 16px on each side)
const HORIZONTAL_PADDING = 32;
// 2. Calculate column width based on the AVAILABLE space
const COLUMN_WIDTH = (width - HORIZONTAL_PADDING) / 7;

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];

const MonthTimelineGrid = () => {
  // Mock data for 31 days
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <View className="flex-1 bg-white px-4">
      {/* Weekday Labels */}
      <View className="flex-row border-b border-gray-200">
        {WEEKDAYS.map((day) => (
          <View
            key={day}
            style={{ width: COLUMN_WIDTH }}
            className="py-2 items-center"
          >
            <Text className="text-gray-500 text-[10px] font-bold">{day}</Text>
          </View>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row flex-wrap">
          {days.map((day) => {
            // Mock logic: Show meetings on certain days
            const hasMeeting = day % 2 === 0 && day < 20;

            return (
              <View
                key={day}
                style={{ width: COLUMN_WIDTH, height: 110 }}
                className="border-r border-b border-gray-100 p-1"
              >
                <Text className="text-[10px] text-gray-400 font-bold mb-1">
                  {day < 10 ? `0${day}` : day}
                </Text>

                {hasMeeting && (
                  <View className="flex-1 justify-center">
                    <View className="flex-row items-center gap-1 mb-1">
                      <View className="w-1.5 h-1.5 rounded-full bg-Primary" />
                      <Text className="text-Primary text-[8px] font-bold">
                        Meeting
                      </Text>
                    </View>
                    <Text className="text-gray-800 text-[8px] mb-0.5">
                      08:00
                    </Text>
                    <Text className="text-Primary text-[8px] font-bold">
                      +2 More
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default MonthTimelineGrid;
