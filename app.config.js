// app.config.js
import "dotenv/config"; // loads variables from .env automatically

export default ({ config }) => {
  return {
    ...config,
    expo: {
      name: "MobileTechBenchAi",
      slug: "MobileTechBenchAi",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/images/icon.png",
      scheme: "mobiletechbenchai",
      userInterfaceStyle: "automatic",
      newArchEnabled: true,
      assetBundlePatterns: ["assets/fonts/*", "assets/images/*", "**/*"],

      ios: {
        supportsTablet: true,
        bundleIdentifier: "com.anonymous.MobileTechBenchAi",
      },

      android: {
        softwareKeyboardLayoutMode: "resize",
        adaptiveIcon: {
          backgroundColor: "#E6F4FE",
          foregroundImage: "./assets/images/android-icon-foreground.png",
          backgroundImage: "./assets/images/android-icon-background.png",
          monochromeImage: "./assets/images/android-icon-monochrome.png",
        },
        edgeToEdgeEnabled: true,
        predictiveBackGestureEnabled: false,
        package: "com.anonymous.MobileTechBenchAi",
      },

      web: {
        output: "static",
        favicon: "./assets/images/favicon.png",
      },

      plugins: [
        "expo-router",
        [
          "expo-splash-screen",
          {
            image: "./assets/images/splash-icon.png",
            imageWidth: 200,
            resizeMode: "contain",
            backgroundColor: "#ffffff",
            dark: {
              backgroundColor: "#000000",
            },
          },
        ],
        "expo-font",
        "expo-asset",
        "expo-secure-store",
        "expo-web-browser",
      ],

      experiments: {
        typedRoutes: true,
        reactCompiler: true,
      },

      extra: {
        API_URL: process.env.EXPO_BASE_URL,
      },
    },
  };
};
