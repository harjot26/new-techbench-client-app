import { View, Text } from "react-native";
import React from "react";
import SubUserMainParent from "@/src/components/(subUsers)/subUserMainParent";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";

const SubUsers = () => {
  return (
    <MainLayout>
      <SubUserMainParent />
    </MainLayout>
  );
};

export default SubUsers;
