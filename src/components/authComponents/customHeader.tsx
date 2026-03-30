import { View, Text, Platform } from "react-native";
import React from "react";
import { getBoldPlatForm } from "@/src/utils/platform";

interface header {
  title?: string;
  classNameContainer?: string;
  classNameText?: string;
}

const CustomHeader = ({
  title,
  classNameContainer = "",
  classNameText = "",
}: header) => {
  return (
    <View className={` w-full  ${classNameContainer}`}>
      <Text
        className={` text-white text-center text-4xl ${getBoldPlatForm("bold")} ${classNameText}`}
        style={Platform.OS === "android" ? { lineHeight: 44 } : undefined}
      >
        {title}
      </Text>
    </View>
  );
};

export default CustomHeader;
