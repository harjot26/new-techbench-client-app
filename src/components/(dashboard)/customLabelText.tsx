import { View, Text } from "react-native";
import React from "react";
import { getRegularPlatForm } from "@/src/utils/platform";

const CustomLabelRender = ({
  label,
  color,
}: {
  label: string;
  color: string;
}) => {
  return (
    <View className={`w-fit flex flex-row items-center bg-pink-200.`}>
      <View
        style={{
          width: 8,
          height: 8,
          backgroundColor: color,
          borderRadius: 1,
          marginRight: 4,
        }}
      ></View>
      <Text
        className={`text-sm ${getRegularPlatForm} lg:text-xl text-Black-customBlack`}
      >
        {label}
      </Text>
    </View>
  );
};

export default CustomLabelRender;
