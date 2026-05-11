import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";

import { turfs } from "../../data/turfs";

export default function ExploreScreen() {

  const [selectedSport, setSelectedSport] =
    useState("⚽ Football");

  const [search, setSearch] =
    useState("");

  const sports = [
    "⚽ Football",
    "🏏 Cricket",
    "🥅 Futsal",
    "🏸 Badminton",
    "🎾 Tennis",
  ];

  const filteredTurfs = turfs.filter(
    (turf) => {

      const cleanSport =
        selectedSport.replace(/[^\w\s]/gi, "").trim();

      const matchesSport =
        turf.sport === cleanSport;

      const matchesSearch =
        turf.name
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesSport && matchesSearch;
    }
  );

  return (
    <>
      <StatusBar barStyle="light-content" />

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
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 40,
              fontWeight: "900",
              letterSpacing: -1,
            }}
          >
            Explore
          </Text>

          <Text
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 15,
              marginTop: 10,
              lineHeight: 22,
            }}
          >
            Discover premium sports turfs
            near your location.
          </Text>

          {/* SEARCH */}
          <View
            style={{
              marginTop: 26,
              backgroundColor: "#121212",
              borderRadius: 22,
              borderWidth: 1,
              borderColor: "#1f1f1f",
              paddingHorizontal: 18,
            }}
          >
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search turf, sport or location..."
              placeholderTextColor="#666"
              style={{
                color: "#fff",
                paddingVertical: 18,
                fontSize: 15,
              }}
            />
          </View>
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingLeft: 22,
            marginTop: 24,
          }}
        >
          {sports.map((item, index) => (

            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPress={() =>
                setSelectedSport(item)
              }
              style={{
                backgroundColor:
                  selectedSport === item
                    ? "#00ff99"
                    : "#121212",

                paddingHorizontal: 20,
                paddingVertical: 12,
                borderRadius: 18,
                marginRight: 10,

                borderWidth:
                  selectedSport === item
                    ? 0
                    : 1,

                borderColor: "#1f1f1f",
              }}
            >
              <Text
                style={{
                  color:
                    selectedSport === item
                      ? "#000"
                      : "#fff",

                  fontWeight: "800",
                  fontSize: 13,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>

          ))}
        </ScrollView>

        {/* SECTION TITLE */}
        <View
          style={{
            paddingHorizontal: 22,
            marginTop: 30,
            marginBottom: 18,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 26,
              fontWeight: "900",
            }}
          >
            Nearby Turfs
          </Text>

          <Text
            style={{
              color: "#777",
              marginTop: 6,
              fontSize: 14,
            }}
          >
            Best matches for your location
          </Text>
        </View>

        {/* TURF LIST */}
        <View
          style={{
            paddingHorizontal: 22,
            paddingBottom: 40,
          }}
        >

          {filteredTurfs.length > 0 ? (

            filteredTurfs.map((item) => (

              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                onPress={() =>
                  router.push({
                    pathname: "../turf-details",
                    params: {
                      id: item.id,
                    },
                  })
                }
                style={{
                  marginBottom: 22,
                  borderRadius: 28,
                  overflow: "hidden",
                }}
              >

                <ImageBackground
                  source={item.image}
                  resizeMode="cover"
                  style={{
                    height: 270,
                    justifyContent: "flex-end",
                  }}
                >

                  {/* OVERLAY */}
                  <View
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                      backgroundColor:
                        "rgba(0,0,0,0.55)",
                    }}
                  />

                  {/* CONTENT */}
                  <View
                    style={{
                      padding: 18,
                    }}
                  >

                    {/* TOP ROW */}
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent:
                          "space-between",

                        alignItems: "center",
                      }}
                    >

                      <View>
                        <Text
                          style={{
                            color: "#fff",
                            fontSize: 26,
                            fontWeight: "900",
                          }}
                        >
                          {item.name}
                        </Text>

                        <Text
                          style={{
                            color: "#cfcfcf",
                            marginTop: 6,
                            fontSize: 14,
                          }}
                        >
                          {item.distance} • ⭐ 4.9
                        </Text>
                      </View>

                      <View
                        style={{
                          backgroundColor:
                            "#00ff99",

                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 12,
                        }}
                      >
                        <Text
                          style={{
                            color: "#000",
                            fontSize: 12,
                            fontWeight: "900",
                          }}
                        >
                          OPEN
                        </Text>
                      </View>

                    </View>

                    {/* BOTTOM ROW */}
                    <View
                      style={{
                        marginTop: 16,
                        flexDirection: "row",
                        justifyContent:
                          "space-between",

                        alignItems: "center",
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

                      <View
                        style={{
                          backgroundColor: "#fff",
                          paddingHorizontal: 18,
                          paddingVertical: 10,
                          borderRadius: 14,
                        }}
                      >
                        <Text
                          style={{
                            color: "#000",
                            fontWeight: "900",
                            fontSize: 13,
                          }}
                        >
                          View Details
                        </Text>
                      </View>

                    </View>

                  </View>
                </ImageBackground>
              </TouchableOpacity>

            ))

          ) : (

            <View
              style={{
                alignItems: "center",
                marginTop: 40,
              }}
            >
              <Text
                style={{
                  color: "#666",
                  fontSize: 16,
                }}
              >
                No turfs found 😔
              </Text>
            </View>

          )}

        </View>
      </ScrollView>
    </>
  );
}