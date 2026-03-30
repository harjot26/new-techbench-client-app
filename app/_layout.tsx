import "../global.css";
import { SplashScreen, Stack, useRouter, useSegments } from "expo-router";
import useAppFonts from "@/src/utils/fonts";
import React, { useEffect } from "react";
import { AuthProvider, useAuth } from "@/src/services/context/authContext";
import { ActivityIndicator, View } from "react-native";

// This will help us to prevents SplashScreen from Auto Hiding while the fonts are in loading state.
SplashScreen.preventAutoHideAsync();

// This will controls the navigation based on the auth state:
function AuthGate({ children }: { children: React.ReactNode }) {
  const { accessToken, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Don't do anything until we know if the token is there or not:
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!accessToken && !inAuthGroup) {
      // Not logged in, but trying to access a protected screen
      router.replace("/(auth)/login");
    } else if (accessToken && inAuthGroup) {
      // Logged in but currently on auth screens (login/register)
      // change this path to the real main screen
      router.replace("/(main)/(tabs)/dashboard");
    }
  }, [loading, accessToken, segments]);

  // While we restore token from SecureStore:
  if (loading) {
    return (
      <View className={`flex-1 items-center justify-center`}>
        <ActivityIndicator />
      </View>
    );
  }

  return <>{children}</>;
}

export default function RootLayout() {
  const [fontsLoaded, errorLoaded] = useAppFonts();

  useEffect(() => {
    if (fontsLoaded || errorLoaded) {
      // Once the fonts loaded SplashScreen will immediately hides the Splashscreen with the help of hideAsync.
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, errorLoaded]);

  if (!fontsLoaded && !errorLoaded) return null;

  return (
    <AuthProvider>
      <AuthGate>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </AuthGate>
    </AuthProvider>
  );
}
