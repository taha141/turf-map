import { useEffect } from "react";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  ActivityIndicator,
} from "react-native";

export default function IndexScreen() {

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {

    try {

      const user =
        await AsyncStorage.getItem("user");

      if (user) {

        router.replace("/home");

      } else {

        router.replace("/login");
      }

    } catch (error) {

      router.replace("/login");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#050505",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator
        size="large"
        color="#00ff99"
      />
    </View>
  );
}