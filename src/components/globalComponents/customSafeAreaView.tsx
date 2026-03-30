import { View, Text } from "react-native";
import React, { Children } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

interface prop {
  children?: React.ReactNode;
  className?: string;
  edges?: {};
}

const CustomSafeAreaView = ({ children = "", className, edges }: prop) => {
  return (
    <SafeAreaView className={`flex-1 ${className}`} edges={edges}>
      {children}
    </SafeAreaView>
  );
};

export default CustomSafeAreaView;
