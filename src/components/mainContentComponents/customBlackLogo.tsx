import { View, Text, Image } from "react-native";
import React from "react";
import image from "@/src/constants/image";

const CustomBlackLogo = () => {
  return (
    <Image
      source={image.logoBlackText}
      className={`w-[45%] h-7`}
      resizeMode="contain"
    />
  );
};

export default CustomBlackLogo;
