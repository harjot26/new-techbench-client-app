import React, { createContext, useContext, useEffect, useState } from "react";
import { authStorage } from "@/src/api/authStorage";
import api, { setAccessToken } from "@/src/api/axios";
import { router } from "expo-router";
import { callLogoutApi } from "@/src/api/authLogout";

type AuthContextType = {
  accessToken: string | null;
  loading: boolean;
  login: (
    tokens: { access: string; refresh: string },
    user?: any
  ) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [accessTokenState, setAccessTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  //BootStrap: laod token from storage on app start
  useEffect(() => {
    const init = async () => {
      try {
        const storedAccessToken = await authStorage.getAccessToken();
        if (storedAccessToken) {
          setAccessTokenState(storedAccessToken);
          setAccessToken(storedAccessToken); // update Axios
        }
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const login = async (
    tokens: { access: string; refresh: string },
    user?: any
  ) => {
    await authStorage.saveTokens(tokens.access, tokens.refresh);
    if (user) {
      await authStorage.saveUserDetails(user);
    }
    setAccessTokenState(tokens.access);
    setAccessToken(tokens.access);
  };

  const logout = async () => {
    try {
      // calling backend end point for logout:
      await callLogoutApi();
    } catch (error) {
      console.log("login failed", error);
    }
    //clear everything from secure storage
    await authStorage.clear();
    // Clear in-memory token from axios
    setAccessTokenState(null);
    setAccessToken(null);
    // Navigate to the login screen:
    router.replace("/(auth)/login");
  };

  return (
    <AuthContext.Provider
      value={{ accessToken: accessTokenState, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook:

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
