import { LinearGradient } from "expo-linear-gradient"; // 1. LinearGradient import karein
import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";

export default function CounterScreen() {
  const router = useRouter();

  return (
    // 2. View ki jagah LinearGradient use karein aur colors array pass karein
    <LinearGradient
      colors={["rgba(2, 0, 36, 1)", "rgba(9, 9, 121, 1)", "rgba(0, 212, 255, 1)"]}
      locations={[0, 0.35, 1]} // CSS gradient ke 0%, 35%, 100% stop locations
      start={{ x: 0.5, y: 0 }} // Angle (175 deg) ke hisab se vertical direction
      end={{ x: 0.5, y: 1 }}
      style={{
        flex: 1,
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center", // alignContent ki jagah alignItems screen center karne ke liye
      }}
    >
      <Text style={{ textAlign: "center", fontSize: 30, color: "white" }}>
        This is Counter screen
      </Text>

      <TouchableOpacity
        onPress={() => router.navigate("/")}
        style={{
          marginTop: 10,
          borderColor: "white",
          borderWidth: 2,
          paddingHorizontal: 20,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ textAlign: "center", fontSize: 20, color: "white" }}>
          Home
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}