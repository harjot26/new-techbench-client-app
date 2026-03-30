import { View, Text } from "react-native";
import React from "react";

interface cardFields {
  className?: string;
  children?: React.ReactNode;
}
const CustomAuthCard = ({ className = "", children }: cardFields) => {
  return (
    <View
      className={`bg-white w-full h-fit flex-col rounded-xl px-5 py-6 gap-4 ${className}`}
    >
      {children}
    </View>
  );
};

export default CustomAuthCard;
