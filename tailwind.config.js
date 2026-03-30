/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      screens: {
        xs: "320px",
        sm: "360px",
        md: "400px",
        lg: "430px",
      },
      colors: {
        Primary: "#6D28D9",

        white: "#FFFFFF",

        blue: {
          coolBlue: "#F6F8FA",
          oceanHaze: "#9EA1A8",
          paleBlue: "#EAECF0",
          linkColor: "#0000FF",
        },

        Gray: {
          lightGray: "#EFEFEF",
          brightDarkGray: "#EEEEEE",
          darkGray: "#4B4B4C",
          neutralGray: "#E8E8E8",
          dustGray: "#979797",
          ashGray: "#C8CCD0",
          ashShadeGray: "#7B7B7B",
          mediumQuickSilver: "#A3A3A3",
          quickSilver: "#A4A4A4",
          silverChalice: "#ACACAC",
        },

        purple: {
          vibrantPurple: "#8D57E1",
        },

        black: {
          black: "#000000",
          chineseBlack: "#161616",
          jetBlack: "#0A0A0A",
        },

        green: {
          veryLightGreen: "#ECFDF3",
          green: "#008000",
        },

        red: {
          veryLightRed: "#FFD2D2",
          red: "#FF0000",
        },

        pieChartColors: {
          lightVoilet: "#F0E9FB",
          semiVoilet: "#E2D4F7",
          semiPink: "#C5A9F0",
          voilet: "#9969E4",
          purple: "#6D28D9",
        },
      },
      fontFamily: {
        poppinsThin: ["Poppins_100Thin"],
        poppinsThinItalic: ["Poppins_100Thin_Italic"],
        poppinsExtraLight: ["Poppins_200ExtraLight"],
        poppinsExtraLightItalic: ["Poppins_200ExtraLight_Italic"],
        poppinsLight: ["Poppins_300Light"],
        poppinsLightItalic: ["Poppins_300Light_Italic"],
        poppinsRegular: ["Poppins_400Regular"],
        poppinsRegularItalic: ["Poppins_400Regular_Italic"],
        poppinsMedium: ["Poppins_500Medium"],
        poppinsMediumItalic: ["Poppins_500Medium_Italic"],
        poppinsSemiBold: ["Poppins_600SemiBold"],
        poppinsSemiBoldItalic: ["Poppins_600SemiBold_Italic"],
        poppinsBold: ["Poppins_700Bold"],
        poppinsBoldItalic: ["Poppins_700Bold_Italic"],
        poppinsExtraBold: ["Poppins_800ExtraBold"],
        poppinsExtraBoldItalic: ["Poppins_800ExtraBold_Italic"],
        poppinsBlack: ["Poppins_900Black"],
        poppinsBlackItalic: ["Poppins_900Black_Italic"],
        satoshi: ["Satoshi Variable"],
      },
    },
  },
  plugins: [],
};
