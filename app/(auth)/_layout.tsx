import { View, Text } from "react-native";
import React from "react";
import { Stack } from "expo-router";

const Auth_layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="forgotPassword" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="newPassword" />
    </Stack>
  );
};

export default Auth_layout;
