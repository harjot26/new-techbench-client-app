import { View, Text, Platform } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const AuthKeyboardWrapper = ({ children }: { children: React.ReactNode }) => {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      keyboardOpeningTime={0}
      extraScrollHeight={Platform.OS === "android" ? 100 : 48}
      extraHeight={0}
      contentContainerStyle={{
        minHeight: "85%",
        // paddingHorizontal: 20,
        // paddingTop: 32,
        paddingBottom: insets.bottom + 40,
        justifyContent: "center",
      }}
      showsVerticalScrollIndicator={false}
      bounces={false}
      keyboardShouldPersistTaps={"handled"}
    >
      {children}
    </KeyboardAwareScrollView>
  );
};

export default AuthKeyboardWrapper;
