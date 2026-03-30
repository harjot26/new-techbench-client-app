import {
  View,
  Text,
  ScrollView,
  Modal,
  Pressable,
  Animated,
  StyleSheet,
  Platform,
  TextInput,
  Keyboard,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import CustomSafeAreaView from "../globalComponents/customSafeAreaView";
import CustomBackArrow from "../authComponents/customBackArrow";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import CustomTextInputField from "../globalComponents/customTextInputField";
import { colors } from "@/src/constants/colors";
import { getRegularPlatForm } from "@/src/utils/platform";
import CustomButton from "../globalComponents/customButton";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import CustomRangeBar from "./customRangeBar";
import AsyncStorage from "@react-native-async-storage/async-storage";

type filterProp = {
  visible: boolean;
  onClose: () => void;
};
const CITY_STORAGE_KEY = "@filter_city_tags";
const COUNTRY_STORAGE_KEY = "@filter_country_tags";

const FilterComponent: React.FC<filterProp> = ({ visible, onClose }) => {
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(100);
  const [minExpValue, setMinExpValue] = useState(0);
  const [maxExpValue, setMaxExpValue] = useState(40);
  const slideAnime = useRef(new Animated.Value(0)).current; // 0 hidden , 1 visible

  const [form, setForm] = useState({
    city: "",
    country: "",
    maxExperienceRange: "",
    minExperienceRange: "",
    Minrate: "",
    MaxRate: "",
  });
  const [tagCity, setTagCity] = useState<string[]>([]);
  const [tagCountry, setTagCountry] = useState<string[]>([]);

  // --- 1. LOAD DATA ON STARTUP ---
  useEffect(() => {
    const cityloadTags = async () => {
      try {
        const citySavedTags = await AsyncStorage.getItem(CITY_STORAGE_KEY);
        if (citySavedTags !== null) {
          setTagCity(JSON.parse(citySavedTags));
        }
      } catch (e) {
        console.error("Failed to load tags", e);
      }
    };
    cityloadTags();
  }, []);

  useEffect(() => {
    const countryloadTags = async () => {
      try {
        const countrySavedTags =
          await AsyncStorage.getItem(COUNTRY_STORAGE_KEY);
        if (countrySavedTags !== null) {
          setTagCountry(JSON.parse(countrySavedTags));
        }
      } catch (e) {
        console.error("Failed to load tags", e);
      }
    };
    countryloadTags();
  }, []);

  // --- 2. SAVE DATA HELPER ---
  const citySaveTagsToStorage = async (newTags: any) => {
    try {
      await AsyncStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(newTags));
    } catch (e) {
      console.error("Failed to save tags", e);
    }
  };

  // --- 2. SAVE DATA HELPER ---
  const countrySaveTagsToStorage = async (newTags: any) => {
    try {
      await AsyncStorage.setItem(COUNTRY_STORAGE_KEY, JSON.stringify(newTags));
    } catch (e) {
      console.error("Failed to save tags", e);
    }
  };

  // --- 3. ADD TAG LOGIC ---
  const handleCityAddTag = () => {
    if (form.city.trim().length > 0) {
      const cityUpdatedTags = [...tagCity, form.city.trim()];
      setTagCity(cityUpdatedTags);
      citySaveTagsToStorage(cityUpdatedTags); // Persist to phone storage
      setForm((prev) => ({ ...prev, city: "" }));
      Keyboard.dismiss(); // Close keyboard
    }
  };

  const handleCountryAddTag = () => {
    if (form.country.trim().length > 0) {
      const countryUpdatedTags = [...tagCountry, form.country.trim()];
      setTagCountry(countryUpdatedTags);
      countrySaveTagsToStorage(countryUpdatedTags); // Persist to phone storage
      setForm((prev) => ({ ...prev, country: "" }));
      Keyboard.dismiss(); // Close keyboard
    }
  };

  // --- 4. REMOVE TAG LOGIC ---
  const cityRemoveTag = (indexToRemove: number) => {
    const cityUpdatedTags = tagCity.filter(
      (_, index) => index !== indexToRemove
    );
    setTagCity(cityUpdatedTags);
    citySaveTagsToStorage(cityUpdatedTags); // Update persistence
  };

  const countryRemoveTag = (indexToRemove: number) => {
    const countryUpdatedTags = tagCountry.filter(
      (_, index) => index !== indexToRemove
    );
    setTagCountry(countryUpdatedTags);
    countrySaveTagsToStorage(countryUpdatedTags); // Update persistence
  };

  const [options, setOptions] = useState({
    remote: false,
    onSite: false, // Matching your screenshot
    workedHere: false,
  });

  // Animate when visible changes:

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnime, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnime, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const translateY = slideAnime.interpolate({
    inputRange: [0, 1],
    outputRange: [500, 0],
  });

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType="none"
      // presentationStyle="pageSheet"
      style={{ zIndex: 10 }}
      transparent={false}
    >
      <View style={styles.backDrop}>
        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          {/** Back button Functionality: */}
          <View className={`flex flex-row gap-2 items-center`}>
            <Pressable hitSlop={10} onPress={onClose}>
              <MaterialIcons
                name="arrow-back-ios-new"
                size={12}
                color={"black"}
              />
            </Pressable>
            <Text className={`${getRegularPlatForm} text-black-black`}>
              Filter
            </Text>
          </View>

          {/** ScrollView inside Content */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: 40,
              paddingHorizontal: 16,
            }}
          >
            {/* <View
            // className={`bg-yellow-300. flex-1 ${Platform.OS === "android" ? "gap-2" : "gap-4"}`}
            > */}
            {/** Text input fields content: */}
            <View className="flex flex-col gap-2 mt-2">
              <Text className={`${getRegularPlatForm} text-black-black`}>
                Country
              </Text>
              <CustomTextInputField
                placeholder="India"
                value={form.country}
                onChangeText={(e: any) => setForm({ ...form, country: e })}
                onSubmitEditing={handleCountryAddTag}
                returnKeyType="done"
              />
            </View>

            {/* THE TAGCountry LIST (The Pink Boxes) */}
            <View className="flex-row flex-wrap gap-2 mt-2">
              {tagCountry.map((tagCountry, index) => (
                <View
                  key={index}
                  style={{ backgroundColor: "#EBE8FF" }} // Matches your UI screenshot
                  className="flex-row items-center px-3 py-1.5 rounded-sm border border-[#D1C4E9]"
                >
                  <Text className="text-black-chineseBlack text-sm mr-2">
                    {tagCountry}
                  </Text>
                  <TouchableOpacity onPress={() => countryRemoveTag(index)}>
                    <Feather name="x" size={14} color="black" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View className="flex flex-col gap-2 mt-2">
              <Text className={`${getRegularPlatForm} text-black-black`}>
                City
              </Text>
              <CustomTextInputField
                placeholder="Delhi"
                value={form.city}
                onChangeText={(e: any) => setForm({ ...form, city: e })}
                onSubmitEditing={handleCityAddTag}
                returnKeyType="done"
              />
            </View>

            {/* THE TAGS LIST (The Pink Boxes) */}
            <View className="flex-row flex-wrap gap-2 mt-2">
              {tagCity.map((tagCity, index) => (
                <View
                  key={index}
                  style={{ backgroundColor: "#EBE8FF" }} // Matches your UI screenshot
                  className="flex-row items-center px-3 py-1.5 rounded-sm border border-[#D1C4E9]"
                >
                  <Text className="text-black-chineseBlack text-sm mr-2">
                    {tagCity}
                  </Text>
                  <TouchableOpacity onPress={() => cityRemoveTag(index)}>
                    <Feather name="x" size={14} color="black" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View className="flex flex-col gap-2 mt-2 bg-pink-300.">
              <Text className={`${getRegularPlatForm} text-black-black`}>
                Experience Range
              </Text>
              <View className={`flex flex-row gap-2 bg-yellow-200.`}>
                <TextInput
                  placeholder="Min 0 Years"
                  placeholderTextColor={colors.blue.oceanHaze}
                  className="w-[49%] border border-blue-oceanHaze h-12 rounded-lg px-5"
                  value={form.minExperienceRange}
                  onChangeText={(e: any) =>
                    setForm({ ...form, maxExperienceRange: e })
                  }
                  // onChangeText={(text) => {
                  //   const num = parseInt(text) || 0;
                  //   setForm({ ...form, minExperienceRange: text });
                  //   if (num <= maxExpValue) setMinExpValue(num); // Syncs slider
                  // }}
                />
                <TextInput
                  placeholder="Max 40 Years"
                  placeholderTextColor={colors.blue.oceanHaze}
                  className="w-[49%] border border-blue-oceanHaze h-12 rounded-lg px-5"
                  value={form.maxExperienceRange}
                  // onChangeText={(text) => {
                  //   const num = parseInt(text) || 0;
                  //   setForm({ ...form, maxExperienceRange: text });
                  //   if (num <= minExpValue) setMaxExpValue(num); // Syncs slider
                  // }}
                  onChangeText={(e: any) =>
                    setForm({ ...form, minExperienceRange: e })
                  }
                />
              </View>
            </View>

            {/** Range Bar for experience: */}

            <View className="flex flex-row justify-between items-center">
              <Text>{minExpValue}</Text>
              <Text>{maxExpValue}</Text>
            </View>

            <View className="px-1 bg-green-300.">
              <CustomRangeBar
                values={[minExpValue, maxExpValue]}
                min={0}
                max={40}
                // onValueChange={(value: number[]) => {
                //   setMinExpValue(value[0]);
                //   setMaxExpValue(value[1]);

                //   setForm({
                //     ...form,
                //     minExperienceRange: value[0].toString(),
                //     maxExperienceRange: value[1].toString(),
                //   });
                // }}
              />
            </View>

            <View className="flex flex-col gap-2 mt-2 bg-pink-300.">
              <Text className={`${getRegularPlatForm} text-black-black`}>
                Rate/Hour
              </Text>
              <View className={`flex flex-row gap-2 bg-yellow-200.`}>
                <TextInput
                  placeholder="Min $80"
                  placeholderTextColor={colors.blue.oceanHaze}
                  className="w-[49%] border border-blue-oceanHaze h-12 rounded-lg px-5"
                  value={form.MaxRate}
                  onChangeText={(e: any) => setForm({ ...form, MaxRate: e })}
                />
                <TextInput
                  placeholder="Max $300"
                  placeholderTextColor={colors.blue.oceanHaze}
                  className="w-[49%] border border-blue-oceanHaze h-12 rounded-lg px-5"
                  value={form.Minrate}
                  onChangeText={(e: any) => setForm({ ...form, Minrate: e })}
                />
              </View>
            </View>

            {/** Range Bar for rates: */}

            <View className={`flex flex-row justify-between items-center`}>
              <Text>${minValue}</Text>
              <Text>${maxValue}</Text>
            </View>

            <View className="px-1 bg-pink-300.">
              {/* <MultiSlider
              values={[minValue, maxValue]}
              onValuesChange={(values) => {
                setMinValue(values[0]);
                setMaxValue(values[100]);
              }}
              min={0}
              max={100}
              step={1}
              sliderLength={320}
              selectedStyle={{
                backgroundColor: "pink",
              }}
              markerStyle={{
                height: 15,
                width: 15,
                borderRadius: 100,
                backgroundColor: "#fff",
                borderWidth: 2,
                borderColor: "#4f46e5",
              }}
            /> */}
              <CustomRangeBar
                values={[minValue, maxValue]}
                min={0}
                max={100}
                // onValueChange={(values: number[]) => {
                //   setMinValue(values[0]);
                //   setMaxValue(values[1]);
                //   setForm({
                //     ...form,
                //     Minrate: values[0].toString(),
                //     MaxRate: values[1].toString(),
                //   });
                // }}
              />
            </View>

            {/* Checkboxes Section */}
            <View className="flex-row justify-between items-center my-6">
              {/* Remote */}
              <TouchableOpacity
                onPress={() =>
                  setOptions({ ...options, remote: !options.remote })
                }
                className="flex-row items-center gap-2"
              >
                <MaterialIcons
                  name={
                    options.remote ? "check-box" : "check-box-outline-blank"
                  }
                  size={24}
                  color={
                    options.remote ? colors.primary : colors.blue.oceanHaze
                  }
                />
                <Text className={`${getRegularPlatForm} text-black-black`}>
                  Remote
                </Text>
              </TouchableOpacity>

              {/* On-Site */}
              <TouchableOpacity
                onPress={() =>
                  setOptions({ ...options, onSite: !options.onSite })
                }
                className="flex-row items-center gap-2"
              >
                <MaterialIcons
                  name={
                    options.onSite ? "check-box" : "check-box-outline-blank"
                  }
                  size={24}
                  color={
                    options.onSite ? colors.primary : colors.blue.oceanHaze
                  }
                />
                <Text className={`${getRegularPlatForm} text-black-black`}>
                  On-Site
                </Text>
              </TouchableOpacity>

              {/* Worked Here */}
              <TouchableOpacity
                onPress={() =>
                  setOptions({ ...options, workedHere: !options.workedHere })
                }
                className="flex-row items-center gap-2"
              >
                <MaterialIcons
                  name={
                    options.workedHere ? "check-box" : "check-box-outline-blank"
                  }
                  size={24}
                  color={
                    options.workedHere ? colors.primary : colors.blue.oceanHaze
                  }
                />
                <Text className={`${getRegularPlatForm} text-black-black`}>
                  Worked Here
                </Text>
              </TouchableOpacity>
            </View>

            {/** Buttons for filter field: */}

            <View className="flex flex-row gap-2 ">
              <CustomButton title="Apply" containerClassName={`w-[49%]`} />
              <CustomButton
                title="Clear All"
                containerClassName={`w-[49%] border border-Primary bg-white`}
                textClassName={`text-Primary`}
                onPress={async () => {
                  setTagCity([]);
                  setTagCountry([]);
                  setForm({
                    city: "",
                    country: "",
                    maxExperienceRange: "",
                    minExperienceRange: "",
                    Minrate: "",
                    MaxRate: "",
                  });
                  setOptions({
                    remote: false,
                    onSite: false,
                    workedHere: false,
                  });
                  await AsyncStorage.multiRemove([
                    CITY_STORAGE_KEY,
                    COUNTRY_STORAGE_KEY,
                  ]);
                }}
              />
            </View>
            {/* </View> */}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backDrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    // paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
    height: Platform.OS === "ios" ? "95%" : "95%",
  },
});

export default FilterComponent;
