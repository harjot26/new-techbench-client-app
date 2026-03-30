import React from "react";
import { View, Text, ScrollView, Dimensions } from "react-native";
import { colors } from "@/src/constants/colors";

const { width } = Dimensions.get("window");
const MONTH_WIDTH = (width - 48) / 2; // Adjust for padding and gaps
const WEEKDAYS = ["m", "t", "w", "t", "f", "s", "s"];

const YearTimelineGrid = ({
  selectedYear = 2022,
}: {
  selectedYear?: number;
}) => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Helper to generate days for a month (Simplified for static UI)
  const renderMonthDays = (monthIndex: number) => {
    // This is a placeholder for actual calendar logic (e.g., using dayjs)
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const startOffset = new Array(monthIndex % 7).fill(null); // Mock offset for UI alignment

    return [...startOffset, ...days].map((day, index) => {
      const isSelected = day === 2 && monthIndex === 0; // Highlight Jan 02 as in image

      return (
        <View
          key={index}
          className="w-[14.28%] aspect-square items-center justify-center"
        >
          {day && (
            <View
              className={`w-6 h-6 items-center justify-center rounded-full ${isSelected ? "bg-Primary" : ""}`}
            >
              <Text
                className={`text-[10px] ${isSelected ? "text-white" : "text-gray-600"}`}
              >
                {day < 10 ? `0${day}` : day}
              </Text>
            </View>
          )}
        </View>
      );
    });
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-white flex-1 p-4"
    >
      <View className="flex-row flex-wrap justify-between">
        {months.map((monthName, mIdx) => (
          <View key={mIdx} style={{ width: MONTH_WIDTH }} className="mb-8">
            {/* Month Header */}
            <Text className="text-center font-bold text-gray-800 mb-2">
              {monthName}
            </Text>

            {/* Weekday Labels */}
            <View className="flex-row justify-between mb-2">
              {WEEKDAYS.map((day, idx) => (
                <Text
                  key={idx}
                  className="w-[14.28%] text-center text-[10px] text-gray-400 uppercase"
                >
                  {day}
                </Text>
              ))}
            </View>

            {/* Calendar Grid */}
            <View className="flex-row flex-wrap">{renderMonthDays(mIdx)}</View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default YearTimelineGrid;
