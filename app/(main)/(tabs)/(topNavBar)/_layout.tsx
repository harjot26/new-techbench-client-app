import { View, Text } from "react-native";
import React from "react";
import { Stack } from "expo-router";

const TopNavBarlayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="shortlist" />
      <Stack.Screen name="procurement" />
      <Stack.Screen name="invoices" />
      <Stack.Screen name="purchaseOrder" />
      <Stack.Screen name="revision" />
      <Stack.Screen name="escalation" />
      <Stack.Screen name="managerProfile" />
      <Stack.Screen name="subUsers" />
      <Stack.Screen name="feedback" />
      <Stack.Screen name="testingLearning" />
    </Stack>
  );
};

export default TopNavBarlayout;
