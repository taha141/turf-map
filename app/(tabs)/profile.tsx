import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

export default function ProfileScreen() {

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {

      const data =
        await AsyncStorage.getItem("user");

      if (data) {
        setUser(JSON.parse(data));
      }

    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {

    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Logout",

          onPress: async () => {

            await AsyncStorage.removeItem("user");

            router.replace("/login");
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#050505",
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View
        style={{
          paddingTop: 70,
          paddingHorizontal: 22,
          alignItems: "center",
        }}
      >
        {/* PROFILE IMAGE */}
        <View
          style={{
            width: 110,
            height: 110,
            borderRadius: 55,
            backgroundColor: "#1a1a1a",
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 2,
            borderColor: "#00ff99",
          }}
        >
          <Ionicons
            name="person"
            size={50}
            color="#00ff99"
          />
        </View>

        {/* NAME */}
        <Text
          style={{
            color: "#fff",
            fontSize: 28,
            fontWeight: "900",
            marginTop: 16,
          }}
        >
          {user?.fullName || "Guest User"}
        </Text>

        {/* USERNAME */}
        <Text
          style={{
            color: "#00ff99",
            marginTop: 6,
            fontSize: 15,
            fontWeight: "700",
          }}
        >
          @{user?.username || "guest"}
        </Text>

        {/* FAVORITE SPORT */}
        <View
          style={{
            marginTop: 14,
            backgroundColor: "rgba(0,255,153,0.12)",
            borderWidth: 1,
            borderColor: "rgba(0,255,153,0.2)",
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 40,
          }}
        >
          <Text
            style={{
              color: "#00ff99",
              fontWeight: "800",
            }}
          >
            {user?.selectedSports?.join(", ") || "⚽ Football"}
          </Text>
        </View>
      </View>

      {/* STATS */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          marginTop: 36,
          paddingHorizontal: 22,
        }}
      >
        {[
          {
            value: "12",
            label: "Bookings",
          },

          {
            value: "4",
            label: "Favorites",
          },

          {
            value: "₹0",
            label: "Wallet",
          },
        ].map((item, index) => (

          <View
            key={index}
            style={{
              alignItems: "center",
              backgroundColor: "#121212",
              paddingVertical: 20,
              borderRadius: 22,
              width: "30%",
              borderWidth: 1,
              borderColor: "#1f1f1f",
            }}
          >
            <Text
              style={{
                color: "#00ff99",
                fontSize: 22,
                fontWeight: "900",
              }}
            >
              {item.value}
            </Text>

            <Text
              style={{
                color: "#888",
                marginTop: 6,
              }}
            >
              {item.label}
            </Text>
          </View>

        ))}
      </View>

      {/* MENU */}
      <View
        style={{
          marginTop: 40,
          paddingHorizontal: 22,
        }}
      >
        {[
          {
            icon: "calendar",
            title: "My Bookings",
          },

          {
            icon: "heart",
            title: "Favorites",
          },

          {
            icon: "wallet",
            title: "Payments",
          },

          {
            icon: "settings",
            title: "Settings",
          },
        ].map((item, index) => (

          <TouchableOpacity
            key={index}
            activeOpacity={0.85}
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#121212",
              padding: 18,
              borderRadius: 20,
              marginBottom: 14,
              borderWidth: 1,
              borderColor: "#1f1f1f",
            }}
          >
            <Ionicons
              name={item.icon as any}
              size={22}
              color="#00ff99"
            />

            <Text
              style={{
                color: "#fff",
                marginLeft: 14,
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              {item.title}
            </Text>

          </TouchableOpacity>

        ))}
      </View>

      {/* LOGOUT */}
      <View
        style={{
          paddingHorizontal: 22,
          marginTop: 12,
          marginBottom: 50,
        }}
      >
        <TouchableOpacity
          onPress={handleLogout}
          activeOpacity={0.85}
          style={{
            backgroundColor: "#ff3b3b",
            padding: 20,
            borderRadius: 22,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontWeight: "900",
              fontSize: 15,
            }}
          >
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}