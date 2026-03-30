import {
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useAuth } from "@/src/services/context/authContext";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import image from "@/src/constants/image";
import {
  getRegularPlatForm,
  getSemiBoldPlatForm,
  getBoldPlatForm,
} from "@/src/utils/platform";
import CustomBackArrow from "@/src/components/authComponents/customBackArrow";
import { Feather, MaterialIcons, Entypo } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

const ProfileScreen = () => {
  const { logout } = useAuth();

  return (
    <CustomSafeAreaView className="bg-white" edges={["top", "left", "right"]}>
      <MainLayout>
        <ScrollView showsVerticalScrollIndicator={false} className="bg-white">
          {/* --- HEADER BACKGROUND SECTION --- */}
          <View className="h-40 rounded-md bg-Primary relative px-4 pt-4">
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 rounded-full bg-white/20 items-center justify-center">
                <CustomBackArrow color="white" />
              </View>
              <Text
                className={`text-xl text-white ${getSemiBoldPlatForm("semibold")}`}
              >
                My Profile
              </Text>
            </View>

            {/* Overlapping Profile Image Container */}
            <View className="absolute -bottom-16 self-center items-center">
              <View className="w-32 h-32 rounded-full border-4 border-white bg-white overflow-hidden shadow-lg">
                <Image
                  source={image.userImage2}
                  className="w-full h-full"
                  resizeMode="cover" // Fixed the rounding issue
                />
              </View>
              {/* Edit Icon Overlay */}
              <TouchableOpacity className="absolute bottom-2 right-2 bg-Primary w-8 h-8 rounded-full border-2 border-white items-center justify-center">
                <MaterialIcons name="edit" size={16} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* --- USER IDENTITY SECTION --- */}
          <View className="mt-20 items-center px-4">
            <Text
              className={`text-2xl text-black-chineseBlack ${getBoldPlatForm("bold")}`}
            >
              Jacob Jones
            </Text>
            <View className="bg-purple-100 px-3 py-1 rounded-full mt-1">
              <Text
                className={`text-Primary text-sm ${getSemiBoldPlatForm("medium")}`}
              >
                ID: C#000003
              </Text>
            </View>
          </View>

          {/* --- INFORMATION CARD SECTION --- */}
          <View className="mt-8 px-6">
            <View className="bg-white border border-Gray-neutralGray rounded-2xl p-5 shadow-sm">
              <Text
                className={`text-gray-400 text-xs mb-4 uppercase tracking-widest ${getBoldPlatForm("bold")}`}
              >
                Contact Information
              </Text>

              {/* Email Row */}
              <View className="flex-row items-center mb-6">
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
                  <Feather name="mail" size={18} color={colors.primary} />
                </View>
                <View>
                  <Text
                    className={`text-gray-400 text-xs ${getRegularPlatForm}`}
                  >
                    Email Address
                  </Text>
                  <Text
                    className={`text-black-chineseBlack text-sm font-medium`}
                  >
                    harry@gmail.com
                  </Text>
                </View>
              </View>

              {/* Phone Row */}
              <View className="flex-row items-center mb-6">
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
                  <Feather name="phone" size={18} color={colors.primary} />
                </View>
                <View>
                  <Text
                    className={`text-gray-400 text-xs ${getRegularPlatForm}`}
                  >
                    Phone Number
                  </Text>
                  <Text
                    className={`text-black-chineseBlack text-sm font-medium`}
                  >
                    +91 9685562756
                  </Text>
                </View>
              </View>

              {/* Department Row */}
              {/* <View className="flex-row items-center">
                <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
                  <MaterialIcons
                    name="business"
                    size={18}
                    color={colors.primary}
                  />
                </View>
                <View>
                  <Text
                    className={`text-gray-400 text-xs ${getRegularPlatForm}`}
                  >
                    Department
                  </Text>
                  <Text
                    className={`text-black-chineseBlack text-sm font-medium`}
                  >
                    Software Development
                  </Text>
                </View>
              </View> */}
            </View>

            {/* --- LOGOUT BUTTON --- */}
            <Pressable
              onPress={logout}
              className="mt-8 mb-10 bg-purple-50 border border-purple-vibrantPurple rounded-xl flex-row items-center justify-center h-14"
            >
              <Entypo
                name="log-out"
                size={18}
                color={colors.primary}
                className="mr-2"
              />
              <Text className="text-Primary font-bold ml-2">
                Logout Account
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </MainLayout>
    </CustomSafeAreaView>
  );
};

export default ProfileScreen;
