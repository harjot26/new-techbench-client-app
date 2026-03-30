import {
  View,
  Text,
  TextInput,
  TextInputProps,
  Pressable,
  TouchableOpacity,
  Platform,
} from "react-native";
import React, { forwardRef, useState } from "react";
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";

//* Initializing the short name for the icons for our use:
type Family =
  | "antDesign"
  | "entypo"
  | "evil"
  | "feather"
  | "fa"
  | "fa5"
  | "fa6"
  | "fontisto"
  | "foundation"
  | "ion"
  | "materialCommunity"
  | "material"
  | "octi"
  | "simpleLine"
  | "zocial";

//* Map the short family code to actual component

const familyMap: Record<Family, any> = {
  antDesign: AntDesign,
  entypo: Entypo,
  evil: EvilIcons,
  feather: Feather,
  fa: FontAwesome,
  fa5: FontAwesome5,
  fa6: FontAwesome6,
  fontisto: Fontisto,
  foundation: Foundation,
  ion: Ionicons,
  materialCommunity: MaterialCommunityIcons,
  material: MaterialIcons,
  octi: Octicons,
  simpleLine: SimpleLineIcons,
  zocial: Zocial,
};

type IconSlot =
  | {
      family?: Family;
      name: string;
      size?: number;
      color?: string;
      onPress?: () => void;
    }
  | undefined;

type Props = {
  errorText?: string;
  leftIcon?: IconSlot;
  rightIcon?: IconSlot;
  secureToggle?: boolean; // eye/ eye Off on the right
  containerClassName?: string;
  inputClassName?: string;
} & TextInputProps; // inherit ALL native TextInput props

const CustomTextInputField = forwardRef<TextInput, Props>((props, ref) => {
  const {
    errorText,
    leftIcon,
    rightIcon,
    secureToggle,
    containerClassName,
    inputClassName,
    secureTextEntry,
    // placeholder,
    // value,
    // keyboardType,
    // onChangeText,
    // secureTextEntry,
    ...rest
  } = props;

  const [hidden, setHidden] = useState(!!secureTextEntry);

  const Left = leftIcon && familyMap[leftIcon.family ?? "feather"];
  const Right = rightIcon && familyMap[rightIcon.family ?? "feather"];

  const isMultiLine = !!rest.multiline;
  const containerClass = twMerge(
    clsx(
      isMultiLine ? "h-auto" : "h-12",
      ` rounded-xl border border-blue-oceanHaze bg-white px-3`,
      " flex flex-row items-center gap-2",
      errorText ? "border-red-500" : "",
      containerClassName
    )
  );

  return (
    <View className={`w-full`}>
      {/** Wrapper makes a single ROW so icon and input are aligned */}
      <View
        // className={[
        //   `min-h-12 rounded-xl border border-blue-oceanHaze bg-white px-3`,
        //   " flex flex-row items-center px-3 gap-2",
        //   errorText ? "border-red-500" : "",
        //   containerClassName ?? "",
        // ].join("")}

        className={containerClass}
      >
        {leftIcon ? (
          <Pressable onPress={leftIcon?.onPress} className="">
            <Left
              name={leftIcon!.name as any}
              size={leftIcon!.size ?? 16}
              color={leftIcon!.color ?? colors.primary}
            />
          </Pressable>
        ) : null}

        <TextInput
          ref={ref}
          className={twMerge(
            clsx(" flex-1 py-2 w-full h-fit min-h-fit", inputClassName)
          )}
          secureTextEntry={hidden}
          placeholderTextColor={colors.blue.oceanHaze}
          // style={{
          //   paddingVertical: isMultiLine ? 8 : 0, // key for Android
          //   ...(Platform.OS === "android"
          //     ? {
          //         textAlignVertical: isMultiLine ? "top" : "center",
          //         includeFontPadding: false,
          //       }
          //     : {}),

          //   // ...rest.style,
          // }}
          //   placeholderClassName={`text-xs`}
          {...rest}
        />

        {secureToggle ? (
          <TouchableOpacity
            onPress={() => setHidden((v) => !v)}
            className={` items-end`}
          >
            <Ionicons
              name={hidden ? "eye-off" : "eye"}
              size={20}
              color={colors.primary}
            />
          </TouchableOpacity>
        ) : Right ? (
          <Pressable onPress={rightIcon?.onPress} className="">
            <Right
              name={rightIcon!.name as any}
              size={rightIcon!.size ?? 24}
              color={rightIcon!.color ?? colors.primary}
            />
          </Pressable>
        ) : null}
      </View>

      {!!errorText && (
        <Text className={`text-xs text-red-600`}>{errorText}</Text>
      )}
    </View>
  );
});

export default CustomTextInputField;
