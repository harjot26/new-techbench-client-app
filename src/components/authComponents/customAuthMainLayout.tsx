import {
  View,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import React from "react";

interface AuthLayoutProps {
  children?: React.ReactNode;
  className?: string;
}

const CustomAuthMainLayout = ({
  className = "",
  children,
}: AuthLayoutProps) => {
  const screenHeight = Dimensions.get("window").height;
  const topSpacing = screenHeight * 0.08;

  console.log("Screen Height:", screenHeight);
  console.log("Top Space:", topSpacing);

  return (
    // <View className="flex-1 px-5">
    //   {/* Fixed top spacing based on screen height */}
    //   <View style={{ height: topSpacing }} className={`${className}`} />

    //   <View className=" gap-4 items-center">{children}</View>
    //   {/* Flexible bottom spacer */}
    //   {/* <View className="flex-1" /> */}
    // </View>

    <View className="px-5 gap-4 items-center">{children}</View>
  );
};

export default CustomAuthMainLayout;
