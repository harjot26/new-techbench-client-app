import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import CustomButton from "@/src/components/globalComponents/customButton";
import image from "@/src/constants/image";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";

const ManagerProfile = () => {
  const [isCompanyInfoExpanded, setIsCompanyInfoExpanded] = useState(false);
  const [isAddressDetailsExpanded, setIsAddressDetailsExpanded] =
    useState(false);
  const [isSezChecked, setIsSezChecked] = useState(false);

  // Function to toggle SEZ visibility
  const toggleSez = () => setIsSezChecked(!isSezChecked);
  return (
    <View className={`bg-white flex-1 px-4`}>
      {/** Profile Section */}
      <View
        className={`flex flex-row border border-Gray-neutralGray rounded-xl px-2 py-2 w-full mb-4 h-32. mt-2 items-center gap-2`}
      >
        <View className={`relative`}>
          <Image
            source={image.userImage2}
            className={`w-20 h-20 rounded-full `}
          />

          <TouchableOpacity
            className={`w-8 h-8 rounded-full border border-Gray-neutralGray bg-white absolute items-center justify-center -bottom-1 -right-1`}
          >
            <View
              className={`w-6 h-6 bg-Gray-neutralGray items-center justify-center rounded-full`}
            >
              <Feather name="edit-3" color={colors.primary} size={14} />
            </View>
          </TouchableOpacity>
        </View>

        {/** Name and Email Section */}
        <View className={``}>
          <Text
            className={`${getBoldPlatForm("bold")} text-base text-black-chineseBlack`}
          >
            Harry Singh
          </Text>
          <Text className={`${getRegularPlatForm} text-sm text-Gray-dustGray`}>
            harry@gmail.com
          </Text>
          <Text className={`${getRegularPlatForm} text-sm text-Gray-dustGray`}>
            +91 9685562756
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className=" bg-white ">
        {/* Company Info Section */}
        <View className="border border-Gray-neutralGray rounded-xl p-4 mb-4">
          <Pressable
            onPress={() => setIsCompanyInfoExpanded(!isCompanyInfoExpanded)}
            className="flex-row justify-between items-center"
          >
            <Text className="font-bold text-black-chineseBlack">
              Company Info
            </Text>
            <MaterialIcons
              name={
                isCompanyInfoExpanded
                  ? "keyboard-arrow-up"
                  : "keyboard-arrow-down"
              }
              size={24}
              color={colors.primary}
            />
          </Pressable>

          {/* Base Content (Always Visible) */}
          <View className="mt-4">
            <Text className="text-xs text-Gray-dustGray mb-1">
              Line of Business
            </Text>
            <TextInput
              placeholder="About your Business"
              className="border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
            />

            <Text className="text-xs text-Gray-dustGray mb-1">
              Company Name
            </Text>
            <TextInput
              editable={false}
              value="Thinsil Pvt Ltd"
              className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
            />
          </View>

          {/* Expanded Content (Visible on Click) */}
          {isCompanyInfoExpanded && (
            <View>
              <Text className="text-xs text-Gray-dustGray mb-1">
                Taxation Number/GST Number
              </Text>
              <TextInput
                placeholder="0987654321"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />

              <Text className="text-xs text-Gray-dustGray mb-1">
                PAN Number
              </Text>
              <TextInput
                placeholder="0987654321"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />

              <Text className="text-xs text-Gray-dustGray mb-1">
                Incorporation Number
              </Text>
              <TextInput
                placeholder="1234567890"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />
            </View>
          )}
        </View>

        {/** Corporate Address */}
        <View className="border border-Gray-neutralGray rounded-xl p-4 mb-4">
          <Pressable
            onPress={() =>
              setIsAddressDetailsExpanded(!isAddressDetailsExpanded)
            }
            className="flex-row justify-between items-center"
          >
            <Text className="font-bold text-black-chineseBlack">
              Corporate Address Details
            </Text>
            <MaterialIcons
              name={
                isAddressDetailsExpanded
                  ? "keyboard-arrow-up"
                  : "keyboard-arrow-down"
              }
              size={24}
              color={colors.primary}
            />
          </Pressable>

          {/* Base Content (Always Visible) */}
          <View className="mt-4">
            <Text className="text-xs text-Gray-dustGray mb-1">First Line</Text>
            <TextInput
              placeholder="About your Business"
              className="border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
            />

            <Text className="text-xs text-Gray-dustGray mb-1">Second Line</Text>
            <TextInput
              // editable={false}
              // value="Thinsil Pvt Ltd"
              placeholder="About your Business"
              className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
            />

            <Text className="text-xs text-Gray-dustGray mb-1">Landmark</Text>
            <TextInput
              placeholder="About your Business"
              className="border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
            />
          </View>

          {/* Expanded Content (Visible on Click) */}
          {isAddressDetailsExpanded && (
            <View>
              <Text className="text-xs text-Gray-dustGray mb-1">Country</Text>
              <TextInput
                placeholder="India"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />

              <Text className="text-xs text-Gray-dustGray mb-1">State</Text>
              <TextInput
                placeholder="Karnatka"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />

              <Text className="text-xs text-Gray-dustGray mb-1">City</Text>
              <TextInput
                placeholder="Bengaluru"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />

              <Text className="text-xs text-Gray-dustGray mb-1">Pin Code</Text>
              <TextInput
                placeholder="122345"
                className="bg-gray-100 border border-Gray-neutralGray rounded-lg h-12 px-4 mb-4"
              />
              <CustomButton
                title="Request For Change"
                containerClassName="bg-Primary h-12"
              />
            </View>
          )}
        </View>

        {/* SEZ Checkbox Toggle */}
        <Pressable
          onPress={toggleSez}
          className="flex-row items-center gap-2 mb-4 px-2"
        >
          <MaterialIcons
            name={isSezChecked ? "check-box" : "check-box-outline-blank"}
            size={24}
            color={isSezChecked ? colors.primary : colors.Gray.ashShadeGray}
          />
          <Text className="text-black-chineseBlack">SEZ Declaration</Text>
        </Pressable>

        {/* Conditional SEZ Form */}
        {isSezChecked && (
          <View className="border border-Gray-neutralGray rounded-xl p-4 mb-4">
            <Text className="font-bold text-black-chineseBlack mb-4">
              SEZ Declaration Details
            </Text>

            <View className="mb-4">
              <Text className="text-xs text-Gray-dustGray mb-1">
                LUT Number *
              </Text>
              <TextInput
                placeholder="1234567"
                className="border border-Gray-neutralGray rounded-lg h-12 px-4"
              />
            </View>

            <View className="mb-6">
              <Text className="text-xs text-Gray-dustGray mb-1">
                Date of Registration *
              </Text>
              <View className="border border-Gray-neutralGray rounded-lg h-12 px-4 flex-row justify-between items-center">
                <Text className="text-Gray-ashShadeGray">09-02-2025</Text>
                <MaterialIcons
                  name="calendar-today"
                  size={18}
                  color={colors.primary}
                />
              </View>
            </View>

            <CustomButton
              title="Request For Change"
              containerClassName="bg-Primary h-12"
            />
          </View>
        )}

        {/** Documents Section */}
        <View className="mb-6 border border-Gray-neutralGray rounded-xl p-4">
          <Text className="font-bold text-black-chineseBlack mb-3">
            Documents
          </Text>
          {[
            "Incorporation Certificate",
            "GST/Taxation Certificate",
            "Company Pan Certificate",
          ].map((doc, i) => (
            <View
              key={i}
              className="flex-row justify-between items-center border border-Primary/30 rounded-lg p-3 mb-2"
            >
              <Text className="text-Gray-dustGray">{doc}</Text>
              <MaterialIcons
                name="description"
                size={20}
                color={colors.primary}
              />
            </View>
          ))}
        </View>

        {/** Document Request Section */}
        <View className="mb-6 border border-Gray-neutralGray rounded-xl p-4">
          <Text className="font-bold text-black-chineseBlack mb-3">
            Document Request
          </Text>
          {["Aadhar card", "Registration Company Address"].map((doc, i) => (
            <View key={i} className="mb-4">
              {/* Document Label Box */}
              <View className="flex-row justify-between items-center border border-Primary/30 rounded-lg p-3 mb-2">
                <Text className="text-Gray-dustGray">{doc}</Text>
                <MaterialIcons
                  name="description"
                  size={20}
                  color={colors.primary}
                />
              </View>

              {/* Upload Button */}
              <CustomButton
                title="Upload"
                containerClassName="bg-Primary h-10 w-full"
                onPress={() => console.log(`Uploading ${doc}`)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default ManagerProfile;
