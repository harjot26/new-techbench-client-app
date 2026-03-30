// import axios Library - This will our HTTP Client:
import axios from "axios";
import Constants from "expo-constants";
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as SecureStore from 'expo-secure-store'
import { router } from "expo-router";
import formatError from "../utils/formatError";
import { authStorage } from "./authStorage";
import { Alert } from "react-native";
import { callLogoutApi } from "./authLogout";

// Base Url:
const apiUrl = Constants.expoConfig?.extra?.API_URL;

const refreshMessages = [
  "Given token not valid for any token type",
  "Token is invalid or expired",
  "Refresh token has expired or is invalid",
];

// In Memory Token (fast access for axios):
let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

// forcefully logout:
const forceLogout = async () => {
  try {
    await callLogoutApi();
  } catch (e) {
    console.log("Server failed to logout!", e);
  }

  // clear local storage
  await authStorage.clear();
  setAccessToken(null); // clear in-memory token
  router.replace("/(auth)/login");
};

// Axios Instance:
const api = axios.create({
  baseURL: apiUrl, // Every request will be prefixed with this URL
  timeout: 30000,
  // validateStatus: (status) => status >= 200 && status < 300,
  headers: {
    // The below one is that we are sending Json format to the server from client.
    "Content-Type": "application/json",
    // The below one is that we are accepting the Json format data from server to client.
    Accept: "application/json",
  },
});

// Request Interceptor(uses in memory token) - runs before every request:
api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      console.log("Request Sent:", config.url);
    }
    return config;
  },
  (error) => {
    console.log("Request Error: ", error);
    return Promise.reject(error);
  },
);

// Response interceptor(Handles Refresh) - runs after every response:
api.interceptors.response.use(
  (response) => {
    console.log("Response Recieved:", response.status);
    return response;
  },
  async (error) => {
    console.log("Response Error:", error);
    console.log("Response error status:", error?.response?.status);

    const originalRequest = error.config;

    // const handleLogout = async () => {
    //   await authStorage.clear();
    //   setAccessToken(null);
    //   router.replace("/(auth)/login");
    // };

    // Prevent Infinite Loop
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    const isTokenError =
      refreshMessages.includes(error?.response?.data?.detail) &&
      error?.response?.status === 401;
    // (error?.response?.data?.detail ===
    //   "Given token not valid for any token type" ||
    //   error?.response?.data?.detail === "Token is invalid or expired" ||
    //   error?.response?.data?.detail ===
    //     "Refresh token has expired or is invalid")

    if (isTokenError) {
      originalRequest._retry = true;

      const refreshToken = await authStorage.getRefreshToken();
      console.log("Refresh Token:", refreshToken);

      //   if (!refreshToken) {
      //     console.log("!No refresh Token, logging out");
      //     await handleLogout();
      //     return Promise.reject(error);
      //   }

      if (!refreshToken) {
        console.log("!No refresh Token, logging out");
        await forceLogout();
        return Promise.reject(error);
      }

      try {
        const response = await axios.post(`${apiUrl}apigateway/refresh/`, {
          refresh: refreshToken,
        });

        const newAccess = response?.data?.access;
        if (!newAccess) {
          console.log("No access token in refresh response");
        }

        // Save new token:
        await authStorage.saveTokens(newAccess, refreshToken);
        setAccessToken(newAccess);

        //Retry Original Request:
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (refreshError) {
        formatError(refreshError);
        console.log("Refresh failed, logging out!");
        // await handleLogout();
        await forceLogout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
