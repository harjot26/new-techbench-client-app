import { View, Text, StatusBar } from "react-native";
import React from "react";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import TopNavBar from "../../src/components/mainContentComponents/topNavBar";
import { Slot, Stack } from "expo-router";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import Header from "../../src/components/mainContentComponents/header";

const MainRootlayout = () => {
  return (
    <CustomSafeAreaView className="bg-white" edges={["top"]}>
      <StatusBar barStyle={"dark-content"} />

      <View className="px-5 gap-4">
        <Header />
        <TopNavBar />
      </View>

      <Slot />
    </CustomSafeAreaView>
  );
};

export default MainRootlayout;
