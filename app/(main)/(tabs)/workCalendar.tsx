import React, { useState } from "react";
import { View, Pressable } from "react-native";
import { Calendar } from "react-native-calendars"; // Ensure this is installed
import { colors } from "@/src/constants/colors";
import CalendarHeader from "@/src/components/(workCalendarScreens)/customCalendaHeader";
import TimelineGrid from "@/src/components/(workCalendarScreens)/timelineGrid";
import WeekTimelineGrid from "@/src/components/(workCalendarScreens)/weekTimelineGrid";
import CalendarSidebar from "@/src/components/(workCalendarScreens)/calendarSideDrawer";
import dayjs from "dayjs"; // Recommended: npm install dayjs
import MonthTimelineGrid from "@/src/components/(workCalendarScreens)/monthTimelineGrid";
import YearTimelineGrid from "@/src/components/(workCalendarScreens)/yearTimelineGrid";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";

const WorkCalendar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState("Day");
  const [showCalendarPicker, setShowCalendarPicker] = useState(false);

  // Track the actual date selected by the user
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD")
  );

  const renderView = () => {
    switch (viewMode) {
      case "Day":
        return <TimelineGrid />;
      case "Week":
        return <WeekTimelineGrid />;
      case "Month":
        return <MonthTimelineGrid />; // New Component
      case "Year":
        return <YearTimelineGrid />;
      default:
        return <TimelineGrid />;
    }
  };

  // Helper to format the display date (e.g., "01 Jan 2022")
  const displayDate = dayjs(selectedDate).format("DD MMM YYYY");

  return (
    <View className="flex-1 bg-white relative">
      <CalendarHeader
        viewMode={viewMode}
        setViewMode={setViewMode}
        formattedDate={displayDate} // Pass the dynamic date here
        onOpenSidebar={() => setIsSidebarOpen(true)}
        onOpenCalendarPicker={() => setShowCalendarPicker(!showCalendarPicker)}
      />

      {showCalendarPicker && (
        <View className="absolute top-16 left-10 right-10 bg-white z-[60] shadow-xl rounded-xl p-2 border border-gray-100">
          <Calendar
            current={selectedDate}
            onDayPress={(day: any) => {
              setSelectedDate(day.dateString); // Update state with "YYYY-MM-DD"
              setShowCalendarPicker(false); // Close picker
            }}
            markedDates={{
              [selectedDate]: {
                selected: true,
                selectedColor: colors.primary,
              },
            }}
            theme={{
              selectedDayBackgroundColor: colors.primary,
              todayTextColor: colors.primary,
              arrowColor: colors.primary,
            }}
          />
        </View>
      )}

      {/* {viewMode === "Day" ? <TimelineGrid /> : <WeekTimelineGrid />} */}
      {renderView()}

      {isSidebarOpen && (
        <View className="absolute inset-0 z-50 flex-row">
          <Pressable
            className="flex-1 bg-black/20"
            onPress={() => setIsSidebarOpen(false)}
          />
          <CalendarSidebar onClose={() => setIsSidebarOpen(false)} />
        </View>
      )}
    </View>
  );
};

export default WorkCalendar;
