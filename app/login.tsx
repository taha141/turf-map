import {
  Modal,
  View,
  Text,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupIcon, setPopupIcon] = useState("🚀");

  // EMAIL VALIDATION
  const isValidEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleContinue = async () => {
    if (loading) return;

    // validation
    if (!isValidEmail(email)) {
      setPopupIcon("📧");
      setPopupMessage("Enter a valid email address");
      setPopupVisible(true);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://10.215.107.148:5000/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        setLoading(false);
        setPopupIcon("⚠️");
        setPopupMessage("Server not reachable");
        setPopupVisible(true);
        return;
      }

      const data = await response.json();

      if (data.success) {
        setPopupIcon("✅");
        setPopupMessage("OTP sent successfully");
        setPopupVisible(true);

        setTimeout(() => {
          setLoading(false);
          router.push({
            pathname: "/otp",
            params: { email },
          });
        }, 800);
      } else {
        setLoading(false);
        setPopupIcon("❌");
        setPopupMessage("Failed to send OTP");
        setPopupVisible(true);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      setPopupIcon("⚠️");
      setPopupMessage("Network error");
      setPopupVisible(true);
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require("../assets/images/turf.jpg")}
        resizeMode="cover"
        fadeDuration={200}
        style={{ flex: 1 }}
      >
        {/* DARK OVERLAY */}
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.72)",
            paddingHorizontal: 24,
            paddingTop: 80,
            justifyContent: "space-between",
          }}
        >
          {/* HEADER */}
          <View>
            <View
              style={{
                alignSelf: "flex-start",
                backgroundColor: "rgba(0,255,153,0.14)",
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 50,
                marginBottom: 26,
              }}
            >
              <Text style={{ color: "#00ff99", fontSize: 13 }}>
                TURF MAP • PLAY SMART
              </Text>
            </View>

            <Text
              style={{
                color: "#fff",
                fontSize: 52,
                fontWeight: "900",
                lineHeight: 58,
              }}
            >
              Book Your{"\n"}
              <Text style={{ color: "#00ff99" }}>
                Perfect Match
              </Text>
            </Text>

            <Text
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 16,
                marginTop: 18,
                lineHeight: 26,
              }}
            >
              Discover premium sports turfs near you with instant booking.
            </Text>
          </View>

          {/* LOGIN BOX */}
          <View
            style={{
              backgroundColor: "rgba(18,18,18,0.92)",
              borderRadius: 30,
              padding: 24,
              borderWidth: 1,
              borderColor: "#222",
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 24,
                fontWeight: "800",
                marginBottom: 8,
              }}
            >
              Continue
            </Text>

            <Text
              style={{
                color: "#777",
                marginBottom: 18,
              }}
            >
              Enter email to receive OTP
            </Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter Email"
              placeholderTextColor="#666"
              keyboardType="email-address"
              autoCapitalize="none"
              style={{
                backgroundColor: "#1a1a1a",
                color: "#fff",
                padding: 18,
                borderRadius: 18,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                marginBottom: 18,
              }}
            />

            <TouchableOpacity
              disabled={loading}
              onPress={handleContinue}
              style={{
                backgroundColor: "#00ff99",
                padding: 18,
                borderRadius: 18,
                alignItems: "center",
              }}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text
                  style={{
                    fontWeight: "900",
                    color: "#000",
                  }}
                >
                  Continue →
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* FOOTER */}
          <Text
            style={{
              color: "#666",
              textAlign: "center",
              fontSize: 12,
              marginBottom: 20,
            }}
          >
            By continuing you agree to Terms & Privacy Policy
          </Text>
        </View>
      </ImageBackground>

      {/* POPUP */}
      <Modal transparent visible={popupVisible} animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.7)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#121212",
              padding: 26,
              borderRadius: 24,
              width: "85%",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 44 }}>{popupIcon}</Text>

            <Text
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: "700",
                textAlign: "center",
                marginTop: 12,
              }}
            >
              {popupMessage}
            </Text>

            <TouchableOpacity
              onPress={() => setPopupVisible(false)}
              style={{
                marginTop: 20,
                backgroundColor: "#00ff99",
                paddingVertical: 12,
                paddingHorizontal: 28,
                borderRadius: 14,
              }}
            >
              <Text style={{ fontWeight: "900" }}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}