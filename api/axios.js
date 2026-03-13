import axios from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";

function getBaseUrl() {
  if (Platform.OS === "web") {
    return "http://192.168.100.219:3000/api/v1/";
  }

  // For mobile: extract IP from Expo's hostUri (e.g., "192.168.0.105:8081")
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(":")[0];
    console.log("[API] Using backend IP:", ip);
    return `http://${ip}:3000/api/v1/`;
  }

  // Fallback
  return "http://localhost:3000/api/v1/";
}
console.log("ENV VALUE:", process.env.EXPO_PUBLIC_API_URL);
export const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
});