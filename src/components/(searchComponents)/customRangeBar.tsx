import { View, Text, Dimensions } from "react-native";
import React from "react";
import MultiSlider from "@ptomasroos/react-native-multi-slider";

const PURPLE = "#6D28D9";
const SLIDER_LENGTH = Dimensions.get("window").width - 40;

interface props {
  min: number;
  max: number;
  // values: [number , number];
  values: number[];
  // onValueChange?: (values: [number, number]) => void;
  onValueChange?: (values: number[]) => void;
}

const CustomRangeBar = ({ min, max, values, onValueChange }: props) => {
  return (
    <MultiSlider
      values={values}
      min={min}
      max={max}
      sliderLength={SLIDER_LENGTH}
      //   onValuesChange={onChange}
      step={1}
      // reducing the default height and overriding the default padding to 0.
      containerStyle={{
        height: 20,
        justifyContent: "center",
        paddingVertical: 0,
      }}
      selectedStyle={{
        backgroundColor: PURPLE,
      }}
      unselectedStyle={{ backgroundColor: "#e5e5e5" }}
      trackStyle={{
        height: 4,
        borderRadius: 2,
      }}
      markerStyle={{
        height: 14,
        width: 14,
        borderRadius: 10,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        backgroundColor: PURPLE,
        borderWidth: 2,
        borderColor: "#fff",
      }}
    />
  );
};

export default CustomRangeBar;
