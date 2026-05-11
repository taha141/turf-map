import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function TurfDetailsScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#050505",
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO IMAGE */}
      <ImageBackground
        source={require("../assets/images/turf3.jpg")}
        style={{
          height: 420,
          justifyContent: "space-between",
          padding: 24,
          paddingTop: 70,
        }}
        resizeMode="cover"
      >
        {/* DARK OVERLAY */}
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.35)",
          }}
        />

        {/* TOP BAR */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "rgba(255,255,255,0.18)",
            }}
          />

          <TouchableOpacity
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "rgba(255,255,255,0.18)",
            }}
          />
        </View>

        {/* BOTTOM INFO */}
        <View>
          <Text
            style={{
              color: "#fff",
              fontSize: 38,
              fontWeight: "900",
            }}
          >
            Arena Turf ⚽
          </Text>

          <Text
            style={{
              color: "#ddd",
              fontSize: 16,
              marginTop: 8,
            }}
          >
            Football • Cricket • 4.9 ⭐
          </Text>

          <Text
            style={{
              color: "#00ff99",
              fontSize: 22,
              fontWeight: "700",
              marginTop: 12,
            }}
          >
            ₹799/hour
          </Text>
        </View>
      </ImageBackground>

      {/* CONTENT */}
      <View
        style={{
          padding: 22,
        }}
      >
        {/* ABOUT */}
        <Text
          style={{
            color: "#fff",
            fontSize: 24,
            fontWeight: "800",
            marginBottom: 12,
          }}
        >
          About Turf
        </Text>

        <Text
          style={{
            color: "#aaa",
            fontSize: 15,
            lineHeight: 26,
          }}
        >
          Premium football and cricket turf with high-quality grass,
          floodlights, parking and changing rooms. Perfect for
          tournaments and casual matches.
        </Text>

        {/* AMENITIES */}
        <Text
          style={{
            color: "#fff",
            fontSize: 24,
            fontWeight: "800",
            marginTop: 34,
            marginBottom: 18,
          }}
        >
          Amenities
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
          }}
        >
          {[
            "Floodlights",
            "Parking",
            "Washroom",
            "Cafe",
            "Changing Room",
          ].map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#121212",
                paddingHorizontal: 18,
                paddingVertical: 12,
                borderRadius: 18,
                marginRight: 12,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>

        {/* AVAILABLE SLOTS */}
        <Text
          style={{
            color: "#fff",
            fontSize: 24,
            fontWeight: "800",
            marginTop: 34,
            marginBottom: 18,
          }}
        >
          Available Slots
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
          }}
        >
          {["6 PM", "7 PM", "8 PM", "9 PM"].map((slot, index) => (
            <TouchableOpacity
              key={index}
              style={{
                backgroundColor:
                  index === 1 ? "#00ff99" : "#121212",
                paddingHorizontal: 22,
                paddingVertical: 14,
                borderRadius: 18,
                marginRight: 12,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  color: index === 1 ? "#000" : "#fff",
                  fontWeight: "700",
                }}
              >
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOOK BUTTON */}
        <TouchableOpacity
          style={{
            backgroundColor: "#00ff99",
            paddingVertical: 20,
            borderRadius: 22,
            alignItems: "center",
            marginTop: 40,
            marginBottom: 40,
          }}
        >
          <Text
            style={{
              color: "#000",
              fontSize: 18,
              fontWeight: "900",
            }}
          >
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}