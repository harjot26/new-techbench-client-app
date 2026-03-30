import { View, Text } from "react-native";
import React from "react";
import { getSemiBoldPlatForm } from "@/src/utils/platform";

interface subHeaderProps {
  text?: string;
  classNameContainer?: string;
  classNameText?: string;
}
const CustomSubHeader = ({
  text,
  classNameContainer = "",
  classNameText = "",
}: subHeaderProps) => {
  return (
    <View className={`${classNameContainer}`}>
      <Text
        className={` text-Gray-brightGray text-center text-sm ${getSemiBoldPlatForm("medium")} ${classNameText}`}
      >
        {text}
      </Text>
    </View>
  );
};

export default CustomSubHeader;
