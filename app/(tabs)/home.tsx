import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Dimensions,
} from "react-native";

import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { router } from "expo-router";

import { turfs } from "../../data/turfs";

import Animated, {
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {

  const screenWidth = Dimensions.get("window").width;

  const [locationName, setLocationName] =
    useState("Loading...");

    const [user, setUser] = useState<any>(null);


  useEffect(() => {
  getLocation();
  loadUser();
}, []);

  const getLocation = async () => {
  try {
    let { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setLocationName("Location Denied");
      return;
    }

    let location =
      await Location.getCurrentPositionAsync({});

    if (!location) {
      setLocationName("Unavailable");
      return;
    }

    let reverseGeocode =
      await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

    const place = reverseGeocode?.[0];

    setLocationName(
      place?.city || place?.region || "Unknown"
    );

  } catch (error) {
    console.log(error);
    setLocationName("Error");
  }
};

  const loadUser = async () => {
  try {
    const data = await AsyncStorage.getItem("user");

    if (data) {
      setUser(JSON.parse(data));
    }
  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={{
          flex: 1,
          backgroundColor: "#050505",
        }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      >
        {/* HERO */}
        <ImageBackground
          source={require("../../assets/images/turf1.jpg")}
          resizeMode="cover"
          style={{
            height: 500,
            paddingTop: 72,
            paddingHorizontal: 22,
            justifyContent: "space-between",
          }}
        >
          {/* OVERLAY */}
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.45)",
            }}
          />

          {/* TOP BAR */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <Text
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: 13,
                  marginBottom: 6,
                }}
              >
                CURRENT LOCATION
              </Text>

              <Text
                style={{
                  color: "#fff",
                  fontSize: 26,
                  fontWeight: "900",
                }}
              >
                {locationName} 📍
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => console.log("Notifications")}
              style={{
                width: 54,
                height: 54,
                borderRadius: 27,
                backgroundColor: "rgba(0,0,0,0.35)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.15)",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 18 }}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* HERO CONTENT */}
          <Animated.View
            entering={FadeInUp.duration(600)}
            style={{ marginBottom: 48 }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 50,
                letterSpacing: -1.5,
                fontWeight: "900",
                lineHeight: 58,
              }}
            >
              {user?.username
                ? `Hey ${user.username} 👋\n`
                : "Find Your\n"}

              <Text style={{ color: "#00ff99" }}>
                Perfect Turf
              </Text>
            </Text>

            <Text
              style={{
                color: "rgba(255,255,255,0.78)",
                marginTop: 18,
                fontSize: 16,
                lineHeight: 27,
              }}
            >
              Explore premium football, cricket and
              futsal turfs near your location.
            </Text>
          </Animated.View>
        </ImageBackground>

        {/* SEARCH */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(500)}
          style={{
            paddingHorizontal: 20,
            marginTop: -30,
          }}
        >
          <View
            style={{
              backgroundColor: "rgba(18,18,18,0.95)",
              borderRadius: 24,
              paddingHorizontal: 18,
              borderWidth: 1,
              borderColor: "#1f1f1f",
              shadowColor: "#000",
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <TextInput
              placeholder="Search nearby turfs..."
              placeholderTextColor="#666"
              returnKeyType="search"
              selectionColor="#00ff99"
              style={{
                color: "#fff",
                paddingVertical: 18,
              }}
            />
          </View>
        </Animated.View>

        {/* CONTENT */}
        <View style={{ paddingBottom: 50 }}>
          {/* CHIPS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={screenWidth * 0.78 + 18}
            snapToAlignment="start"
            contentContainerStyle={{
              paddingHorizontal: 20,
              marginTop: 24,
            }}
          >
            {[
              "⚽ Football",
              "🏏 Cricket",
              "🥅 Futsal",
              "🏸 Badminton",
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  backgroundColor:
                    index === 0
                      ? "#00ff99"
                      : "#121212",
                  paddingHorizontal: 22,
                  paddingVertical: 14,
                  borderRadius: 20,
                  marginRight: 12,
                }}
              >
                <Text
                  style={{
                    color:
                      index === 0
                        ? "#000"
                        : "#fff",
                    fontWeight: "800",
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* CARDS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: 20,
              paddingTop: 30,
            }}
          >
            {turfs.map((item, index) => (
              <Animated.View
                key={item.id}
                entering={FadeInDown.delay(
                  index * 150
                ).duration(500)}
              >
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "../turf-details",
                      params: {
                        id: item.id,
                      },
                    })
                  }
                >
                  <ImageBackground
                    source={item.image}
                    style={{
                      width: screenWidth * 0.78,
                      height: 390,
                      marginRight: 18,
                      borderRadius: 34,
                      overflow: "hidden",
                      justifyContent:
                        "space-between",
                      padding: 22,
                    }}
                  >
                    
                    <View
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "rgba(0,0,0,0.38)",
                      }}
                    />

                    <View
                      style={{
                        backgroundColor: "rgba(0,0,0,0.52)",
                        padding: 18,
                        borderRadius: 24,
                      }}
                    >
                      <Text
                        style={{
                          color: "#d7d7d7",
                          fontWeight: "700",
                          marginBottom: 8,
                        }}
                      >
                        {item.distance} Away
                      </Text>

                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 30,
                          fontWeight: "900",
                        }}
                      >
                        {item.name}
                      </Text>

                      <View
                        style={{
                          marginTop: 18,
                          alignSelf: "flex-start",
                          backgroundColor: "rgba(0,255,153,0.16)",
                          paddingHorizontal: 16,
                          paddingVertical: 10,
                          borderRadius: 18,
                          borderWidth: 1,
                          borderColor: "rgba(0,255,153,0.25)",
                        }}
                      >
                        <Text
                          style={{
                            color: "#00ff99",
                            fontSize: 20,
                            fontWeight: "900",
                          }}
                        >
                          {item.price}
                        </Text>
                      </View>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </>
  );
}