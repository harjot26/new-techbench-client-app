import { View, Text, ScrollView, Pressable, Image } from "react-native";
import React, { useState } from "react";
import image from "@/src/constants/image";

const SubUserMainParent = () => {
  const [activeTopList, setActiveTopList] = useState("Sub Users");
  const subUsersList = ["Sub Users", "Create Department", "Create Project"];

  const getStatusColorChanges = (status: string, isActive: boolean) => {
    if (!isActive)
      return {
        bg: "white",
        text: "text-gray-400",
        border: "border-gray-200",
      };

    switch (status) {
      case "Sub Users":
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
      case "Create Department":
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
      case "Create Project":
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };

      default:
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
    }
  };

  const handleTopListStatusChange = (status: string) => {
    setActiveTopList(status);
  };

  const filteredStatusBasedData = subUsersList.filter((s) => {});

  const subUserData = [
    {
      profile: "jdsjks",
      name: "Mahesh",
      email: "mahesh@678thinsil.com",
      phone: "6789987654",
      role: "procurement",
      depart: "physical Design",
      createdBy: "erghnok",
    },
    {
      profile: "tyuio",
      name: "Ramesh",
      email: "ramesh@678thinsil.com",
      phone: "9876545678",
      role: "HR",
      depart: "VLSI",
      createdBy: "fkiuyok",
    },
    {
      profile: "oiuytr",
      name: "Parmesh",
      email: "Parmesh@678thinsil.com",
      phone: "2345678906",
      role: "Software Engineer",
      depart: "IT",
      createdBy: "poiuytrdvb",
    },
  ];

  return (
    <View className={``}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {subUsersList.map((sub) => {
          const isActive = activeTopList === sub;
          const colorChange = getStatusColorChanges(sub, isActive);

          return (
            <Pressable
              key={sub}
              className={`border border-Primary bg-white mr-3 px-6 rounded-2xl py-2 ${colorChange.bg} ${colorChange.border}`}
              onPress={() => handleTopListStatusChange(sub)}
            >
              <Text className={`${colorChange.text}`}>{sub}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/** Main Default Sub Users Data: */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {subUserData.map((user, index) => {
          return (
            <View
              key={index}
              className={` flex-row items-center bg-white border border-Gray-neutralGray mt-4 rounded-xl px-3 py-4`}
            >
              <Image
                source={image.userImage2}
                className={`w-12 h-12 rounded-full`}
                resizeMode="cover"
              />

              <View className={`bg-pink-300`}>
                <Text>{user.name}</Text>
                <Text>{user.email}</Text>
                <Text>{user.phone}</Text>
              </View>

              <View className={`bg-lime-300`}>
                <Text>{user.role}</Text>
                <Text>{user.depart}</Text>
                <Text>{user.createdBy}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default SubUserMainParent;
