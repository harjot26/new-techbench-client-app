import { router } from "expo-router";
import { authStorage } from "./authStorage";
import api from "./axios";

export const callLogoutApi = async () => {
  const refresh = await authStorage.getRefreshToken();

  if (!refresh) return;

  return api.post("/apigateway/logout/", { refresh });
};
