import { Platform } from "react-native";

const getRegularPlatForm =
  Platform.OS === "ios" ? "font-satoshi font-normal" : "font-poppinsRegular";

const getBoldPlatForm = (weight = "medium") => {
  if (Platform.OS === "ios") {
    return weight === "bold"
      ? "font-satoshi font-bold"
      : "font-satoshi font-medium";
  } else {
    return weight === "bold" ? "font-poppinsBold" : "font-poppinsMedium";
  }
};

const getSemiBoldPlatForm = (weight = "semibold") => {
  if (Platform.OS === "ios") {
    return weight === "extrabold"
      ? "font-satoshi font-extrabold"
      : "font-satoshi font-semibold";
  } else {
    return weight === "extrabold"
      ? "font-poppinsExtraBold"
      : "font-poppinsSemiBold";
  }
};

export { getRegularPlatForm, getBoldPlatForm, getSemiBoldPlatForm };
