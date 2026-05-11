import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from "react-native";

import { useState } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SetupProfileScreen() {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");

  // ✅ FIXED: multi select sports
  const [selectedSports, setSelectedSports] = useState<string[]>([]);

  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupIcon, setPopupIcon] = useState("✅");

  const [loading, setLoading] = useState(false);

  const sports = ["⚽ Football", "🏏 Cricket", "🏸 Badminton", "🥅 Futsal"];

  // ✅ toggle logic
  const toggleSport = (sport: string) => {
    if (selectedSports.includes(sport)) {
      setSelectedSports(selectedSports.filter((s) => s !== sport));
    } else {
      setSelectedSports([...selectedSports, sport]);
    }
  };

  const handleContinue = async () => {
    if (!username || !fullName) {
      setPopupIcon("⚠️");
      setPopupMessage("Please fill all fields");
      setPopupVisible(true);
      return;
    }

    if (username.includes(" ")) {
      setPopupIcon("❌");
      setPopupMessage("Username should not contain spaces");
      setPopupVisible(true);
      return;
    }

    try {
      setLoading(true);

      const userData = {
        username,
        fullName,
        selectedSports, // ✅ FIXED HERE
        loggedIn: true,
      };

      await AsyncStorage.setItem("user", JSON.stringify(userData));

      setLoading(false);
      setPopupIcon("✅");
      setPopupMessage("Profile Setup Complete");
      setPopupVisible(true);

      setTimeout(() => {
        router.replace("/home");
      }, 1200);

    } catch (error) {
      setLoading(false);
      console.log(error);

      setPopupIcon("❌");
      setPopupMessage("Failed to save user");
      setPopupVisible(true);
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={{ flex: 1, backgroundColor: "#050505" }}
        contentContainerStyle={{
          padding: 24,
          paddingTop: 80,
          paddingBottom: 50,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View>
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: "rgba(0,255,153,0.12)",
              borderWidth: 1,
              borderColor: "rgba(0,255,153,0.22)",
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 40,
              marginBottom: 24,
            }}
          >
            <Text style={{ color: "#00ff99", fontWeight: "800", fontSize: 12 }}>
              COMPLETE YOUR PROFILE
            </Text>
          </View>

          <Text style={{ color: "#fff", fontSize: 46, fontWeight: "900", lineHeight: 52 }}>
            Let’s Build{"\n"}
            <Text style={{ color: "#00ff99" }}>Your Identity</Text>
          </Text>

          <Text style={{ color: "#777", fontSize: 15, lineHeight: 25, marginTop: 18 }}>
            Set up your profile to personalize your Turf Map experience.
          </Text>
        </View>

        {/* FORM */}
        <View style={{ marginTop: 42 }}>
          {/* USERNAME */}
          <Text style={{ color: "#fff", marginBottom: 12, fontWeight: "700" }}>
            Username
          </Text>

          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="@username"
            placeholderTextColor="#666"
            style={{
              backgroundColor: "#121212",
              color: "#fff",
              padding: 20,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: "#222",
              marginBottom: 22,
            }}
          />

          {/* FULL NAME */}
          <Text style={{ color: "#fff", marginBottom: 12, fontWeight: "700" }}>
            Full Name
          </Text>

          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter Full Name"
            placeholderTextColor="#666"
            style={{
              backgroundColor: "#121212",
              color: "#fff",
              padding: 20,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: "#222",
              marginBottom: 28,
            }}
          />

          {/* SPORTS */}
          <Text style={{ color: "#fff", marginBottom: 16, fontWeight: "700" }}>
            Favorite Sports
          </Text>

          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {sports.map((sport, index) => {
              const isSelected = selectedSports.includes(sport);

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => toggleSport(sport)}
                  style={{
                    backgroundColor: isSelected ? "#00ff99" : "#121212",
                    paddingHorizontal: 20,
                    paddingVertical: 14,
                    borderRadius: 18,
                    marginRight: 12,
                    marginBottom: 12,
                    borderWidth: 1,
                    borderColor: isSelected ? "#00ff99" : "#222",
                  }}
                >
                  <Text
                    style={{
                      color: isSelected ? "#000" : "#fff",
                      fontWeight: "800",
                    }}
                  >
                    {sport}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* BUTTON */}
          <TouchableOpacity
            disabled={loading}
            onPress={handleContinue}
            style={{
              backgroundColor: "#00ff99",
              paddingVertical: 20,
              borderRadius: 22,
              alignItems: "center",
              marginTop: 40,
            }}
          >
            {loading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={{ color: "#000", fontSize: 17, fontWeight: "900" }}>
                Continue →
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* POPUP */}
      <Modal visible={popupVisible} transparent animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.7)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 30,
          }}
        >
          <View
            style={{
              width: "100%",
              backgroundColor: "#121212",
              borderRadius: 28,
              padding: 28,
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 52, marginBottom: 14 }}>{popupIcon}</Text>

            <Text
              style={{
                color: "#fff",
                fontSize: 22,
                fontWeight: "800",
                textAlign: "center",
              }}
            >
              {popupMessage}
            </Text>

            <TouchableOpacity
              onPress={() => setPopupVisible(false)}
              style={{
                marginTop: 24,
                backgroundColor: "#00ff99",
                padding: 16,
                borderRadius: 18,
              }}
            >
              <Text style={{ color: "#000", fontWeight: "900" }}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}