import { View, Text, Pressable, ActivityIndicator } from "react-native";
import React from "react";
import { getSemiBoldPlatForm } from "@/src/utils/platform";
import { cn } from "@/src/utils/utils";

interface buttonProps {
  // title?: string;
  title?: React.ReactNode;
  containerClassName?: string;
  textClassName?: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

const CustomButton = ({
  title,
  containerClassName,
  textClassName,
  onPress,
  loading,
  disabled,
}: buttonProps) => {
  return (
    <Pressable
      disabled={disabled || loading}
      className={cn(
        "w-full h-12 rounded-xl bg-purple-vibrantPurple items-center justify-center",
        (disabled || loading) && "opacity-50",
        containerClassName,
      )}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text
          className={cn(
            `text-white ${getSemiBoldPlatForm("medium")} `,
            textClassName,
          )}
        >
          {title}
        </Text>
      )}
      {/* <Text
        className={cn(
          `text-white ${getSemiBoldPlatForm("medium")} `,
          textClassName
        )}
      >
        {title}
      </Text> */}
    </Pressable>
  );
};

export default CustomButton;
