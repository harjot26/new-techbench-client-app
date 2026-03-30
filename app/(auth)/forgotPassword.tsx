import { View, Text, Platform, Alert } from "react-native";
import React, { useState } from "react";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import CustomLinearGradient from "@/src/components/authComponents/customLinearGradient";
import CustomAuthMainLayout from "@/src/components/authComponents/customAuthMainLayout";
import CustomHeader from "@/src/components/authComponents/customHeader";
import CustomSubHeader from "@/src/components/authComponents/customSubHeader";
import CustomLogoName from "@/src/components/authComponents/customLogoName";
import CustomAuthCard from "@/src/components/authComponents/customAuthCard";
import CustomTextInputField from "@/src/components/globalComponents/customTextInputField";
import CustomButton from "@/src/components/globalComponents/customButton";
import AuthKeyboardWrapper from "@/src/components/authComponents/customAuthKeyboardWrapper";
import { router, useLocalSearchParams } from "expo-router";
import CustomBackArrow from "@/src/components/authComponents/customBackArrow";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";

const ForgotPassword = () => {
  // const { email } = useLocalSearchParams();
  // console.log("Email of login user:", email);

  const [email, setEmail] = useState("");

  const handleForgotPassword = async () => {
    try {
      const sendingEmail = {
        email,
      };

      const response = await api.post(
        "/apigateway/forgetpassword/",
        sendingEmail
      );
      console.log("Sending email for forgetPassword:", response);

      Alert.alert("OTP! Sent Successfully to your registered email ID!");
      router.push({
        pathname: "/(auth)/otp",
        params: { email },
      });
    } catch (error) {
      formatError(error);
      Alert.alert("Error! Something Went Wrong, Try again!");
    }
  };

  return (
    <CustomSafeAreaView
      className={`bg-Primary `}
      edges={["top", "left", "right"]}
    >
      <CustomLinearGradient>
        <AuthKeyboardWrapper>
          <CustomAuthMainLayout className="relative">
            <CustomBackArrow className=" absolute left-5 -top-20" />
            <CustomLogoName />
            <CustomHeader title="Forgot Password" />
            <CustomSubHeader text="Please enter your email to reset the password" />

            <CustomAuthCard>
              <CustomTextInputField
                placeholder="example@example"
                leftIcon={{ family: "feather", name: "mail" }}
                keyboardType="email-address"
                returnKeyType="done"
                autoCapitalize="none"
                value={email}
                onChangeText={(txt: string) => setEmail(txt)}
              />
              <CustomButton title="Send" onPress={handleForgotPassword} />
            </CustomAuthCard>
          </CustomAuthMainLayout>
        </AuthKeyboardWrapper>
      </CustomLinearGradient>
    </CustomSafeAreaView>
  );
};

export default ForgotPassword;
