import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@/src/constants/colors";

interface prop {
  children?: React.ReactNode;
}
const CustomLinearGradient = ({ children }: prop) => {
  return (
    <LinearGradient
      colors={[
        colors.primary,
        colors.primary,
        colors.blue.coolBlue,
        colors.blue.coolBlue,
      ]}
      locations={[0, 0.5, 0.5, 1]}
      style={{ flex: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

export default CustomLinearGradient;
