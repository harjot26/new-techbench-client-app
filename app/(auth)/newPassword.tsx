import { View, Text, Platform, Alert } from "react-native";
import React, { useState } from "react";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import CustomLinearGradient from "@/src/components/authComponents/customLinearGradient";
import AuthKeyboardWrapper from "@/src/components/authComponents/customAuthKeyboardWrapper";
import CustomAuthMainLayout from "@/src/components/authComponents/customAuthMainLayout";
import CustomLogoName from "@/src/components/authComponents/customLogoName";
import CustomHeader from "@/src/components/authComponents/customHeader";
import CustomSubHeader from "@/src/components/authComponents/customSubHeader";
import CustomAuthCard from "@/src/components/authComponents/customAuthCard";
import CustomTextInputField from "@/src/components/globalComponents/customTextInputField";
import CustomButton from "@/src/components/globalComponents/customButton";
import { router, useLocalSearchParams } from "expo-router";
import CustomBackArrow from "@/src/components/authComponents/customBackArrow";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";

const NewPassword = () => {
  const { email } = useLocalSearchParams();
  console.log("Sending Email from updatepassword:", email);

  const [data, setData] = useState({
    password: "",
    confirmPassword: "",
  });

  const sendingUpdatePassword = async () => {
    try {
      const sendingNewPassword = {
        email,
        password: data.confirmPassword,
      };

      const response = await api.patch(
        "/apigateway/register/",
        sendingNewPassword
      );
      console.log("Udpdated password:", response);

      Alert.alert("Successfully Password Updated!");
      router.push("/(auth)/login");
    } catch (error: any) {
      formatError(error);
      console.log("Error!", error);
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
            <CustomBackArrow
              className={` absolute left-5 ${Platform.OS === "ios" ? " -top-20" : " -top-16"}`}
            />
            <CustomLogoName />
            <CustomHeader title="Set a new password" />
            <CustomSubHeader text="Create a new password. Ensure it differs from previous ones for security!" />

            <CustomAuthCard>
              <CustomTextInputField
                placeholder="Enter your password"
                secureTextEntry
                secureToggle
                returnKeyType="next"
                leftIcon={{ family: "feather", name: "lock" }}
                value={data.password}
                onChangeText={(e: any) => setData({ ...data, password: e })}
              />

              <CustomTextInputField
                placeholder="Confirm your password"
                secureTextEntry
                secureToggle
                returnKeyType="done"
                leftIcon={{ family: "feather", name: "lock" }}
                value={data.confirmPassword}
                onChangeText={(e: any) =>
                  setData({ ...data, confirmPassword: e })
                }
              />

              <CustomButton
                title="Update password"
                onPress={sendingUpdatePassword}
              />
            </CustomAuthCard>
          </CustomAuthMainLayout>
        </AuthKeyboardWrapper>
      </CustomLinearGradient>
    </CustomSafeAreaView>
  );
};

export default NewPassword;
