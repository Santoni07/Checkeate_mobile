import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveTokens = async (access, refresh) => {
  await AsyncStorage.setItem("accessToken", access);
  await AsyncStorage.setItem("refreshToken", refresh);
};
