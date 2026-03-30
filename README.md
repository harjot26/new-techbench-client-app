# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

**Application Run Commands:**

- npx expo start
- npx expo prebuild
  -- cd ios:
- pod install
- npx expo run:ios
- npx expo run:android
- npx expo start --clear
- npx expo prebuild --clean

**Resetting the project:**

- npm run reset-project

**Expo lint understanding:**

- npx expo install eslint
  -- npx eslint --init

- npm install --save-dev @typescript-eslint/parser @typescript-eslint/eslint-plugin eslint-plugin-react
- npm install --save-dev eslint-plugin-react-native
- npm install --save-dev globals
- npm install --save-dev @eslint/js

- npx expo lint
  -- is used to run ESLint (a JavaScript/TypeScript linter) on your project’s source code — using Expo’s built-in linting configuration.

- npx expo lint --fix
  -- Automatically fixes lint errors where possible

**Reactotron Debugger:**

- [Reactotron-Debbuger]:
  -- [npm i --save-dev reactotron-react-native]
  -- create a ReactotronConfig.js file:
  -- Paste this thing inside the code:

       -- import Reactotron from "reactotron-react-native";
       Reactotron.configure() // controls connection & communication settings
       .useReactNative() // add all built-in react native plugins
       .connect(); // let's connect!

-- paste this on the entry file or main file:
-- And this line should come on the 1st line, then only it will work on ios as well:
-- if (**DEV**) {
require("../ReactotronConfig");
}

**Packages Installed For this project:**

- [Reactotron-Debbuger]:
  -- [npm i --save-dev reactotron-react-native]

- [Expo-Doctor]:
  -- [npx expo-doctor]

- [React-Native-DotEnv]:
  -- npm i dotenv

- [Native-Wind-v4]:
  -- npm install nativewind react-native-reanimated@~3.17.4 react-native-safe-area-context@5.4.0
  -- npm install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11

- [Tailwind-Clsx]:
  -- npm i clsx

- [Tailwind-Merge]:
  -- npm i tailwind-merge

- [Frontend-Backend-Connectivity]:
  -- npm i axios

- [Responsive-Screen-Packages]:
  -- npm i react-native-device-info
  -- npm i react-native-size-matters

- [Expo-font-package]:
  -- npx expo install expo-font

- [Expo-google-poppins-font]:
  -- npx expo install @expo-google-fonts/poppins

- [Expo-Assets-Package]:
  // To Link the Custom Fonts to our project
  -- npx expo install expo-asset

- [Expo-linear-Gradient]:
  -- npx expo install expo-linear-gradient

- [Switch-Toggle-Button]:
  -- npm i react-native-switch-toggle

- [Local-Storage-package]:
  -- npm i @react-native-async-storage/async-storage
  -- npx expo install expo-secure-store

- [Keyboard-Avoding-View-Package]:
  -- npm i react-native-keyboard-aware-scroll-view

- [Auto-Grow_TextInput-For-Multiline]:
  -- npm i react-native-autogrow-textinput

- [Range-Slider]:
  -- npm i @ptomasroos/react-native-multi-slider

- [Date-Time-Picker]:
  -- npx expo install @react-native-community/datetimepicker

- [Calender]:
  -- npm i react-native-calendars
  -- npm install dayjs

- [Charts]:
  -- npm i victory-native
  -- npm i react-native-gifted-charts
  -- npm i @shopify/react-native-skia

- [Date-Fns-Package]:
  -- npm i date-fns

- [DropDown-Package]:
  -- npm i @react-native-picker/picker

- [DropDown-Package-Inside-Parent-ScrollView]:
  -- npm i react-native-element-dropdown

- [Open_local_files_on_System]:
  -- npx expo install expo-document-picker

- [Terms_And_Condition]:
  -- npx expo install react-native-markdown-display

- [Open_WebBrowser_inside_the_app_&_fileSharing_&_Opening_Local_Files]:
  -- npx expo install expo-file-system expo-sharing expo-web-browser

- [To-Show-The-Plurals-Of-The-Name]:
  -- npm install pluralize  
  -- npm i --save-dev @types/pluralize
