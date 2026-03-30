import { View, Text, Pressable } from "react-native";
import React from "react";
import { getSemiBoldPlatForm } from "@/src/utils/platform";
import { Href, Link } from "expo-router";
import { colors } from "@/src/constants/colors";

interface linkProp {
  text?: string;
  onPress?: () => void;
  containerClassName?: string;
  textContainerClassName?: string;
  styleContainer?: {};
}
const CustomTextLink = ({
  text,
  onPress,
  containerClassName,
  textContainerClassName,
  styleContainer,
}: linkProp) => {
  return (
    <Pressable
      className={` items-center justify-center ${containerClassName}`}
      onPress={onPress}
    >
      <Text
        className={`text-Primary leading-[18px] ${getSemiBoldPlatForm("semibold")} ${textContainerClassName}`}
        style={[
          styleContainer,
          {
            borderBottomWidth: 1.5,
            borderBottomColor: colors.primary,
            includeFontPadding: false, // is Android-only and removes the default top/bottom font padding.
          },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};

export default CustomTextLink;
