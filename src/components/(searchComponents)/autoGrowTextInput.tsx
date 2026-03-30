import { View, Text, TextInputProps, TextInput, Platform } from "react-native";
import React, { forwardRef } from "react";
import { cn } from "@/src/utils/utils";
import { colors } from "@/src/constants/colors";

type AutoGrowInputProps = {
  containerClassName?: string;
  inputStyleClassName?: string;
} & TextInputProps;

const AutoGrowTextInput = forwardRef<TextInput, AutoGrowInputProps>(
  (props, ref) => {
    const { containerClassName, inputStyleClassName, ...rest } = props;
    return (
      <View
        className={` ${Platform.OS === "ios" ? "py-2" : "py-0"} my-4 px-2 w-full min-h-fit h-fit max-h-40 border border-Gray-ashGray rounded-md ${containerClassName}`}
      >
        <TextInput
          ref={ref}
          placeholderTextColor={colors.blue.oceanHaze}
          className={cn(
            "flex-grow min-h-9 h-fit",
            Platform.OS === "ios" && "pt-2",
            inputStyleClassName
          )}
          {...rest}
        />
      </View>
    );
  }
);

export default AutoGrowTextInput;
