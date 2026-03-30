import { View, Text } from "react-native";
import React from "react";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { router } from "expo-router";

const CustomBackArrow = ({
  className = "",
  onPress,
  color = "",
}: {
  className?: string;
  onPress?: () => void;
  color?: string;
}) => {
  return (
    // <View className="">
    <Feather
      name="arrow-left"
      size={20}
      color={"white"}
      className={` ${className}`}
      onPress={() => router.back()}
    />
    // <MaterialIcons
    //   name="arrow-back-ios-new"
    //   size={20}
    //   color={"white"}
    //   className={` ${className}`}
    // />
    // </View>
  );
};

export default CustomBackArrow;
