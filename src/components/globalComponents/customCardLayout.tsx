import { View, Text, Pressable } from "react-native";
import React from "react";
import { cn } from "@/src/utils/utils";

interface CustomCardProps {
  children?: React.ReactNode;
  containerClassName?: string;
  innerClassName?: string;
  onPress?: () => void;
}

const CustomCardLayout: React.FC<CustomCardProps> = ({
  children,
  containerClassName,
  innerClassName,
  onPress,
}) => {
  return (
    <Pressable
      // key={indx}
      className={cn(
        "w-full border border-Gray-neutralGray bg-white h-fit px-3 py-3 rounded-xl",
        containerClassName
      )}
      onPress={onPress}
    >
      <View className={cn("gap-2", innerClassName)}>{children}</View>
    </Pressable>
  );
};

export default CustomCardLayout;
