if (__DEV__) {
  require("../ReactotronConfig");
}

import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import { useAuth } from "@/src/services/context/authContext";
import { Link, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function Index() {
  const { accessToken, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (accessToken) {
      router.replace("/(main)/(tabs)/dashboard");
    } else {
      router.replace("/(auth)/login");
    }
  }, [loading, accessToken]);
  return (
    <CustomSafeAreaView>
      <View className={`flex-1 items-center justify-center`}>
        <ActivityIndicator />
      </View>
    </CustomSafeAreaView>
  );
}
