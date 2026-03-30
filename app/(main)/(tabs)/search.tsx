import { View, Text } from "react-native";
import React from "react";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import SearchComponent from "../../../src/components/(searchComponents)/searchComponent";
import FilterComponent from "../../../src/components/(searchComponents)/filterComponent";
import AvialableResources from "@/src/components/(searchComponents)/avialableResources";

const Search = () => {
  return (
    <MainLayout>
      <SearchComponent />
      <AvialableResources />
    </MainLayout>
  );
};

export default Search;
