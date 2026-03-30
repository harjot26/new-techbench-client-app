import { View, Text, Image, Pressable } from "react-native";
import React, { useCallback, useState } from "react";
import CustomBlackLogo from "@/src/components/mainContentComponents/customBlackLogo";
import image from "@/src/constants/image";
import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { getRegularPlatForm, getSemiBoldPlatForm } from "@/src/utils/platform";
import { colors } from "@/src/constants/colors";
import { router } from "expo-router";
import api from "@/src/api/axios";

interface userType {
  email: string;
  id: number;
  name: string;
}

const Header = () => {
  const [user, setUser] = useState<userType>();
  const handleGetLoginData = useCallback(async () => {
    const res = await api.get("/apigateway/login/");
  }, []);
  return (
    <View className="flex flex-row items-center justify-between mt-2">
      <CustomBlackLogo />

      <View className="flex flex-row justify-between items-center gap-2">
        <Pressable onPress={() => router.push("/(screens)/profileScreen")}>
          <Image
            source={image.userImage2}
            className="w-7 h-7 rounded-full"
            resizeMode="contain"
          />
        </Pressable>
        <View className="">
          <Text
            className={`text-sm text-Gray-darkGray ${getSemiBoldPlatForm("semibold")}`}
          >
            Jacob Jones
          </Text>
          <Text className={`text-xs text-Gray-darkGray ${getRegularPlatForm}`}>
            ID: C#000003
          </Text>
        </View>
        <EvilIcons name="bell" size={26} color={colors.Gray.darkGray} />
      </View>
    </View>
  );
};

export default Header;
