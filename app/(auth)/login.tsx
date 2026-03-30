import { View, Text, Platform, Alert } from "react-native";
import React, { useState } from "react";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import CustomLinearGradient from "@/src/components/authComponents/customLinearGradient";
import CustomLogoName from "@/src/components/authComponents/customLogoName";
import CustomHeader from "@/src/components/authComponents/customHeader";
import CustomSubHeader from "@/src/components/authComponents/customSubHeader";
import CustomAuthCard from "@/src/components/authComponents/customAuthCard";
import CustomTextInputField from "@/src/components/globalComponents/customTextInputField";
import CustomButton from "@/src/components/globalComponents/customButton";
import CustomTextLink from "@/src/components/authComponents/customTextLink";
import CustomAuthMainLayout from "@/src/components/authComponents/customAuthMainLayout";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { router } from "expo-router";
import AuthKeyboardWrapper from "@/src/components/authComponents/customAuthKeyboardWrapper";
import { useAuth } from "@/src/services/context/authContext";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";

const Login = () => {
  const [email, setEmail] = useState("");
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      const userLoginData = {
        email: form.email,
        password: form.password,
      };

      console.log("User Login Data:", userLoginData);

      const res = await api.post("/apigateway/login/", userLoginData);
      console.log("Response:", res);

      const access = res.data.access;
      const refresh = res.data.refresh;
      const user = res.data.user;

      await login({ access, refresh }, user);
      Alert.alert("Successfully Login!");
      router.replace("/(main)/(tabs)/dashboard");
    } catch (error) {
      formatError(error);
      console.log("login: ", error);
    }
  };
  return (
    <CustomSafeAreaView
      className={`bg-Primary`}
      edges={["top", "left", "right"]}
    >
      <CustomLinearGradient>
        {/* <KeyboardAwareScrollView
          enableOnAndroid
          // scrollEnabled
          // enableAutomaticScroll={true}
          keyboardOpeningTime={0}
          extraScrollHeight={Platform.OS === "android" ? 120 : 48}
          extraHeight={0}
          contentContainerStyle={{
            // flexGrow: 1,
            paddingBottom: insets.bottom + 40,
          }}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps={"handled"}
        > */}

        <AuthKeyboardWrapper>
          <CustomAuthMainLayout>
            <CustomLogoName />
            {/* Header Content: */}
            <CustomHeader title="Sign in to your Account" />
            {/** Sub Header Content: */}
            <CustomSubHeader text="Enter your email and password to login" />

            {/** Card Content: */}

            <CustomAuthCard>
              <View className={`gap-4`}>
                <CustomTextInputField
                  placeholder="example@example"
                  keyboardType="email-address"
                  returnKeyType="next"
                  autoCapitalize="none"
                  leftIcon={{ family: "feather", name: "mail" }}
                  containerClassName=""
                  onChangeText={(e: any) => setForm({ ...form, email: e })}
                />

                <CustomTextInputField
                  placeholder="Enter password"
                  secureTextEntry
                  secureToggle
                  returnKeyType="done"
                  leftIcon={{ family: "feather", name: "lock" }}
                  containerClassName=""
                  onChangeText={(e: any) => setForm({ ...form, password: e })}
                />
              </View>

              <CustomButton
                title="Log In"
                containerClassName=""
                onPress={handleLogin}
                textClassName=""
              />

              <CustomTextLink
                text="Forgot password?"
                // onPress={() =>
                //   router.push({
                //     pathname: "/(auth)/forgotPassword",
                //     params: { email: form.email },
                //   })
                // }
                onPress={() => router.push("/(auth)/forgotPassword")}
              />
            </CustomAuthCard>
          </CustomAuthMainLayout>
        </AuthKeyboardWrapper>
        {/* </KeyboardAwareScrollView> */}
      </CustomLinearGradient>
    </CustomSafeAreaView>
  );
};

export default Login;
