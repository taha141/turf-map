import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { useState } from "react";

import { router, useLocalSearchParams } from "expo-router";

export default function OtpScreen() {

  const params = useLocalSearchParams();
  const email = Array.isArray(params.email)
    ? params.email[0]
    : params.email;

  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {

    try {

      if (!email || !otp) {
        alert("Missing data");
        return;
      }

      const response = await fetch(
        "http://10.215.107.148:5000/verify-otp",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {

        alert("Login Success");

        router.replace("/setup-profile");

      } else {

        alert("Invalid OTP");
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <View
        style={{
          flex: 1,
          backgroundColor: "#050505",
          justifyContent: "center",
          paddingHorizontal: 24,
        }}
      >
        {/* TITLE */}
        <Text
          style={{
            color: "#fff",
            fontSize: 42,
            fontWeight: "900",
            lineHeight: 48,
          }}
        >
          Verify{"\n"}
          <Text style={{ color: "#00ff99" }}>
            OTP
          </Text>
        </Text>

        {/* SUBTEXT */}
        <Text
          style={{
            color: "#777",
            fontSize: 15,
            lineHeight: 24,
            marginTop: 18,
            marginBottom: 34,
          }}
        >
          Enter the OTP sent to your email address.
        </Text>

        {/* OTP INPUT */}
        <TextInput
          value={otp}
          onChangeText={setOtp}
          placeholder="Enter OTP"
          placeholderTextColor="#666"
          keyboardType="number-pad"
          style={{
            backgroundColor: "#121212",
            color: "#fff",
            paddingVertical: 20,
            paddingHorizontal: 18,
            borderRadius: 20,
            fontSize: 18,
            borderWidth: 1,
            borderColor: "#222",
            marginBottom: 22,
          }}
        />

        {/* BUTTON */}
        <TouchableOpacity
          onPress={verifyOtp}
          activeOpacity={0.85}
          style={{
            backgroundColor: "#00ff99",
            paddingVertical: 20,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#000",
              fontSize: 17,
              fontWeight: "900",
            }}
          >
            Verify OTP →
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}