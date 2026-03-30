import { View, Text, Platform } from "react-native";
import React from "react";
import { Stack, Tabs } from "expo-router";
import { colors } from "@/src/constants/colors";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const Tabslayout = () => {
  return (
    // <Stack>
    //   <Stack.Screen name="dashboard" />
    //   <Stack.Screen name="search" />
    //   <Stack.Screen name="timesheet" />
    //   <Stack.Screen name="workCalendar" />
    // </Stack>

    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.blue.oceanHaze,
        tabBarStyle: {
          backgroundColor: "white",
          borderTopWidth: 0, // removes top border width
          elevation: 0, // helps to remove the borderTOp width/shadow on android
          shadowOpacity: 0, // helps to remove the borderTOp width/shadow on ios
          borderTopColor: "white",
          //   paddingBottom: 10,
          height: Platform.OS === "ios" ? 60 : 65,
        },
        tabBarLabelStyle: {
          fontSize: Platform.OS === "ios" ? 11 : 12,
          //   marginTop: 2,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, focused }) => (
            // <Feather name="grid" color={color} size={size} />
            <MaterialCommunityIcons
              name="view-dashboard-outline"
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name="search-outline" color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="timesheet"
        options={{
          title: "TimeSheet",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name="time-outline" color={color} size={24} />
            // <Feather name="clock" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="workCalendar"
        options={{
          title: "Work Calendar",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name="calendar" color={color} size={24} />
          ),
        }}
      />

      <Tabs.Screen
        name="(topNavBar)"
        options={{
          href: null, // hiding it from bottom bar
        }}
      />
    </Tabs>
  );
};

export default Tabslayout;
