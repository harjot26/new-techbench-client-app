import { View, Text, Image } from "react-native";
import React from "react";
import image from "@/src/constants/image";

const CustomLogoName = () => {
  return (
    <Image
      source={image.logoWhiteText}
      className={`w-[45%] h-7`}
      resizeMode="contain"
    />
  );
};

export default CustomLogoName;
