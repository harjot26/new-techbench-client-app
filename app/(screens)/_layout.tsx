import React from "react";
import { Stack } from "expo-router";

const Screenlayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="notificationScreen" />
      <Stack.Screen name="profileScreen" />
    </Stack>
  );
};

export default Screenlayout;
