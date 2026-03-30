import { View, Text, Alert } from "react-native";
import React, { useState } from "react";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import CustomLinearGradient from "@/src/components/authComponents/customLinearGradient";
import AuthKeyboardWrapper from "@/src/components/authComponents/customAuthKeyboardWrapper";
import CustomAuthMainLayout from "@/src/components/authComponents/customAuthMainLayout";
import CustomHeader from "@/src/components/authComponents/customHeader";
import CustomSubHeader from "@/src/components/authComponents/customSubHeader";
import CustomLogoName from "@/src/components/authComponents/customLogoName";
import CustomAuthCard from "@/src/components/authComponents/customAuthCard";
import CustomButton from "@/src/components/globalComponents/customButton";
import CustomTextLink from "@/src/components/authComponents/customTextLink";
import { getBoldPlatForm, getSemiBoldPlatForm } from "@/src/utils/platform";
import CustomTextInputField from "@/src/components/globalComponents/customTextInputField";
import { router, useLocalSearchParams } from "expo-router";
import CustomBackArrow from "@/src/components/authComponents/customBackArrow";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";

const OTP = () => {
  const { email: rawEmail } = useLocalSearchParams();
  const email = Array.isArray(rawEmail)
    ? rawEmail[0]?.trim()
    : (rawEmail ?? "").trim();
  console.log("Email:", email);

  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");
  const [otp5, setOtp5] = useState("");
  const [otp6, setOtp6] = useState("");

  const sendigOtpData = async () => {
    try {
      const normalizeEmail = Array.isArray(email)
        ? email[0]?.trim()
        : (email ?? "").trim();
      const otp = `${otp1}${otp2}${otp3}${otp4}${otp5}${otp6}`.trim();

      if (!normalizeEmail) {
        Alert.alert(
          "Error!",
          "Email is missing, please go back and try again!"
        );
        return;
      }

      if (otp.length !== 6) {
        Alert.alert("Error", "Please enter the 6-digit OTP.");
        return;
      }
      const otpData = {
        email: normalizeEmail,
        otp,
      };
      console.log("Sending Otp Data:", otpData);

      const response = await api.patch("/apigateway/forgetpassword/", otpData);
      console.log("Otp response:", response);

      Alert.alert("OTP! verified Successfully!");
      router.push({
        pathname: "/(auth)/newPassword",
        params: { email: normalizeEmail },
      });
    } catch (error: any) {
      formatError(error);
      Alert.alert("Something Went Wrong!", error);
    }
  };

  const resendingOTP = async () => {
    try {
      const resendEmail = {
        email,
      };

      console.log("Resending Email:", resendEmail);

      const response = await api.post(
        "/apigateway/forgetpassword/",
        resendEmail
      );
      console.log("Resend Data:", response);

      Alert.alert("Successfully resent opt your registered email id!");
    } catch (error: any) {
      formatError(error);
      Alert.alert("Error!", error);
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
            <CustomHeader title="Check your email" />
            <CustomSubHeader text="We sent a link to example@example, please enter 6 digit code mentioned in the email!" />

            <CustomAuthCard>
              <View className="w-full flex flex-row justify-evenly">
                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp1}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp1(e)}
                  />
                </View>

                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp2}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp2(e)}
                  />
                </View>

                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp3}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp3(e)}
                  />
                </View>

                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp4}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp4(e)}
                  />
                </View>

                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp5}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp5(e)}
                  />
                </View>

                <View className="w-[15%] h-12 rounded-xl">
                  <CustomTextInputField
                    value={otp6}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(e: any) => setOtp6(e)}
                  />
                </View>
              </View>

              <CustomButton title="Verify Code" onPress={sendigOtpData} />

              <View className=" flex flex-row items-center justify-center gap-1">
                <Text className={`${getBoldPlatForm("medium")} text-sm`}>
                  Haven't got the code yet?
                </Text>
                <CustomTextLink
                  text="Resend code"
                  textContainerClassName="text-xs"
                  onPress={resendingOTP}
                />
              </View>
            </CustomAuthCard>
          </CustomAuthMainLayout>
        </AuthKeyboardWrapper>
      </CustomLinearGradient>
    </CustomSafeAreaView>
  );
};

export default OTP;
