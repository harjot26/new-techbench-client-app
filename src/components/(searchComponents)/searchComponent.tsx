import {
  View,
  Text,
  Platform,
  TextInput,
  Pressable,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import SwitchToggle from "react-native-switch-toggle";
import { colors } from "@/src/constants/colors";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import CustomTextInputField from "../globalComponents/customTextInputField";
import { Feather } from "@expo/vector-icons";
import { cn } from "@/src/utils/utils";
import AutoGrowTextInput from "./autoGrowTextInput";
import CustomButton from "../globalComponents/customButton";
import FilterComponent from "./filterComponent";
import { useFocusEffect } from "expo-router";
import api from "@/src/api/axios";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

// const storage_key = "@search_tags";
interface searchKey {
  id: number;
  search_key: string;
  user: number;
  created_at: string;
}

const SearchComponent = () => {
  const [searchKey, setSearchKey] = useState<searchKey[]>([]);
  const [isEnabled, setIsEnabled] = useState(false);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string[]>([]); // start with empty array
  const [showSortByList, setShowSortByList] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const sortByData = ["Relevent", "Newer", "Older"];

  const toggleSwitch = () => setIsEnabled((prev) => !prev);
  const sortByToggle = () => setShowSortByList((prevSort) => !prevSort);

  // Load data of search key on startup:
  // useEffect(() => {
  //   const loadTags = async () => {
  //     try {
  //       const savedTag = await AsyncStorage.getItem(storage_key);

  //       if (savedTag !== null) {
  //         setTag(JSON.parse(savedTag));
  //       }
  //     } catch (e) {
  //       console.error("Failed to load tags", e);
  //     }
  //   };
  //   loadTags();
  // }, []);

  // Save Data Logic
  // const saveTagsToStorag = async (newTag: any) => {
  //   try {
  //     await AsyncStorage.setItem(storage_key, JSON.stringify(newTag));
  //   } catch (e) {
  //     console.error("Failed to save tags", e);
  //   }
  // };

  // Add Tag Logic:
  // const handleAddTag = () => {
  //   if (query.trim().length > 0) {
  //     const updatedTag = [...tag, query.trim()];
  //     setTag(updatedTag);
  //     saveTagsToStorag(updatedTag); // Persist to phone storage
  //     setQuery(""); // Clear input
  //     Keyboard.dismiss(); // Close keyboard
  //   }
  // };

  // const removeTag = (indexToRemove: number) => {
  //   const updatedTags = tag.filter((_, index) => index !== indexToRemove);
  //   setTag(updatedTags);
  //   saveTagsToStorag(updatedTags); // Update persistence
  // };

  useFocusEffect(
    useCallback(() => {
      console.log("[Search] focused → close filter");
      setIsFilterOpen(false);
      handleGetSearchQuery();
      return () => {
        console.log("[Search] unfocus cleanup");
      };
    }, [])
  );

  console.log("render SearchComponent, isFilterOpen =", isFilterOpen);

  const handleGetSearchQuery = useCallback(async () => {
    try {
      const response = await api.get("/apigateway/search_key/");
      console.log("Api response:", response);
      setSearchKey(response.data);
    } catch (error) {}
  }, []);

  const handleRemoveSearchKey = (txt: string) => {
    const remove = searchKey.filter((prev) => prev.search_key !== txt);
    setSearchKey(remove);
  };

  const handlePostSearchQuery = async () => {
    console.log("Post Search Query: ", query);
    try {
      const duplicate = searchKey.some((prev) => query === prev.search_key);
      if (duplicate) return;
      const data = { search_key: query };
      const res = await api.post("/apigateway/search_key/", data);
      console.log("Sending Post Query", res.data);

      setSearchKey((prev) => [...prev, res.data]);
      setQuery("");
    } catch (error) {}
  };

  return (
    <View>
      <View className={`flex flex-row gap-2 items-center`}>
        <SwitchToggle
          switchOn={isEnabled}
          onPress={toggleSwitch}
          circleColorOff={colors.white}
          circleColorOn={colors.white}
          backgroundColorOff={colors.Gray.lightGray}
          backgroundColorOn={colors.primary}
          containerStyle={{
            width: 40,
            height: 18,
            borderRadius: 25,
            boxShadow: `inset 0 1px 6px rgba(0,0,0,0.16)`,
            position: "relative",
          }}
          circleStyle={{
            width: 15,
            height: 15,
            borderRadius: 100,
            borderColor: "rgba(0,0,0,0.16)",
            borderWidth: 1,
            position: "absolute",
            shadowColor: "#000",
            shadowOpacity: 0.15,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            ...Platform.select({
              android: { elevation: 6 },
            }),
          }}
        />

        {isEnabled ? (
          <Text className={`${getRegularPlatForm} text-black-black text-sm `}>
            Search
          </Text>
        ) : (
          <Text className={`${getRegularPlatForm} text-black-black text-sm`}>
            Prompt
          </Text>
        )}
      </View>

      {/* Harryyyy */}

      {/* <View className="my-5 w-full min-h-fit h-fit max-h-40 flex flex-row bg-cyan-300">
        <Feather name="lock" className="w-10 bg-red-500" />

        <TextInput
          defaultValue="Hello People"
          multiline
          numberOfLines={5}
          className={cn(
            "flex-grow min-h-9 h-fit bg-pink-300",
            Platform.OS === "ios" && "pt-2"
          )}
        />

        <Feather name="send" className="w-10 bg-red-500" />
      </View> */}

      {/** Search Input Fields */}
      {isEnabled ? (
        <View className=" w-full h-fit bg-cyan-300.  ">
          <AutoGrowTextInput
            value={value}
            onChangeText={(value) => setValue(value)}
            placeholder="Enter your prompt"
            multiline
            numberOfLines={4}
          />

          <CustomButton
            title="Submit"
            containerClassName="w-[50%] mx-auto bg-Primary"
          />
        </View>
      ) : (
        <View>
          <CustomTextInputField
            placeholder="search"
            containerClassName="border-Gray-ashGray rounded-md h-10 my-4"
            value={query}
            onChangeText={(val) => setQuery(val)}
            onSubmitEditing={handlePostSearchQuery}
            returnKeyType="done"
            rightIcon={{
              family: "feather",
              name: "filter",
              color: "black",
              size: 18,
              onPress: () => setIsFilterOpen(true),
            }}
          />

          {/** Pink Box Search TextInput Data: */}

          <View className={`flex-row flex-wrap gap-2 mt-2 mb-2`}>
            {searchKey.map((txt, index) => (
              <View
                key={index}
                className="flex-row items-center bg-[#F0E6FF] px-3 py-1 rounded-sm border border-[#E0D0FF]"
              >
                <Text className="text-[#4A4A4A] text-sm mr-2">
                  {txt.search_key}
                </Text>
                <TouchableOpacity
                  onPress={() => handleRemoveSearchKey(txt.search_key)}
                >
                  <Feather name="x" size={14} color="#000" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/** Sort By Options: */}

          <View className=" relative">
            <Pressable
              className={`w-[40%] h-8 px-2 bg-white border border-Gray-ashGray rounded-md items-center justify-center self-end `}
              onPress={sortByToggle}
            >
              <Text
                className={`text-sm text-black-chineseBlack ${getBoldPlatForm("medium")}`}
              >
                Sort By: {sortBy}
              </Text>
            </Pressable>

            {showSortByList && (
              <View
                className={`w-[20%] h-20 justify-center items-center rounded-md self-end absolute top-8 bg-white border border-Gray-ashGray z-50`}
              >
                {sortByData.map((sortText, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSortBy(sortText);
                      setShowSortByList(false);
                    }}
                  >
                    <Text
                      className={`${getBoldPlatForm("medium")} text-sm text-black-chineseBlack`}
                    >
                      {sortText}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      )}

      {/** Filter component data */}
      <FilterComponent
        visible={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </View>
  );
};

export default SearchComponent;
