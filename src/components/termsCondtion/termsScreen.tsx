import MarkDown from "react-native-markdown-display";
import { Pressable, ScrollView, Text, View } from "react-native";
import React from "react";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { getSemiBoldPlatForm } from "@/src/utils/platform";

const Terms = `
# Terms & Conditions

1. Acceptance of Terms
"By accessing or using this website, you agree to be bound by these Terms and Conditions."
"If you do not agree to all the terms and conditions, you may not access the website or use any services."
"Your continued use of the website following the posting of changes will mean you accept those changes."

2. Intellectual Property
"All content, including text, graphics, logos, and software, is the property of [Company Name] and is protected by copyright laws."
"You may not reproduce, duplicate, copy, or sell any portion of the service without express written permission."

3. User Accounts & Content
"You are responsible for maintaining the confidentiality of your account password and for all activities that occur under your account."
"We reserve the right to terminate your account at our sole discretion without notice for conduct that violates these terms."
"By submitting content, you grant us a non-exclusive, royalty-free license to use, reproduce, and publish that content."

4. Limitation of Liability
"In no event shall [Company Name] be liable for any damages arising out of the use or inability to use our services."
"The website is provided 'as is,' with all faults, and we make no representations or warranties of any kind."

5. Termination
"We may terminate or suspend your access immediately, without prior notice, for any reason whatsoever."
"All provisions of the Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, and limitations of liability."

6. Governing Law
"These terms are governed by the laws of [Country/State], and any disputes will be settled in the courts of [City/Region]."

7. Changes to Terms
"We reserve the right to modify or replace these Terms at any time at our sole discretion."

`;

interface TermsProp {
  onAccept: () => void;
  onDecline?: () => void;
}

const TermsScreen = ({ onAccept, onDecline }: TermsProp) => {
  return (
    <ScrollView>
      {onDecline && (
        <Pressable
          onPress={onDecline}
          className={`absolute top-0 right-2 flex-1`}
        >
          {/* <Text>Cancel</Text> */}
          <AntDesign
            name="close-circle"
            size={16}
            color={colors.Gray.darkGray}
          />
        </Pressable>
      )}
      <MarkDown>{Terms}</MarkDown>

      <View
        className={` flex-1 flex-col items-center justify-center gap-2 mt-2  `}
      >
        <Pressable
          onPress={onAccept}
          className={`flex-1 w-[50%] h-10 rounded-md bg-Primary items-center justify-center`}
        >
          <Text className={`text-white ${getSemiBoldPlatForm("semibold")}`}>
            I Accept
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default TermsScreen;
