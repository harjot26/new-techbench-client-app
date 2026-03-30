import { View, Text } from "react-native";
import React from "react";
import { cn } from "@/src/utils/utils";

interface MainProps {
  children?: React.ReactNode;
  className?: string;
}
const MainLayout = ({ className = "", children }: MainProps) => {
  return (
    <View className={cn("flex-1 px-5 pt-4 bg-white", className)}>
      {children}
    </View>
  );
};

export default MainLayout;
