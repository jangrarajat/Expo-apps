import { useRouter } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
// 1. LinearGradient import karein
import { LinearGradient } from "expo-linear-gradient";

export default function IdeaScreen() {
  const router = useRouter();

  return (
    // 2. View ki jagah LinearGradient use karein
    <LinearGradient
      // Dark gray se thoda light dark ka subtle elegant gradient
      colors={["#151515", "#096fd4"]} 
      start={{ x: 0.5, y: 0 }} // Top left se start
      end={{ x: 1, y: 0.5 }}   // Bottom right pe end (diagonal gradient)
      style={{
        flex: 1,
        width: "100%",
        height: "100%",
        justifyContent: "center",
        // alignContent ki jagah alignItems screen center karne ke liye zyada sahi hai
        alignItems: "center", 
        padding: 20, // Content ko edges se dur rakhne ke liye padding add ki
      }}
    >
      {/* 3. Text Style me thoda modern look add karein */}
      <Text
        style={{
          textAlign: "center",
          color: "white",
          fontSize: 34,
          fontWeight: "700", // Bold font for better appearance
          letterSpacing: 0.5,
          textShadowColor: "rgba(0, 0, 0, 0.3)", // Subtle depth effect
          textShadowOffset: { width: 1, height: 1 },
          textShadowRadius: 3,
        }}
      >
        This is Idea screen
      </Text>

      {/* 4. Button style me significant upgrade */}
      <TouchableOpacity
        onPress={() => router.navigate("/counter")}
        activeOpacity={0.7} // Press effect ke liye feedback
        style={{
          marginTop: 25,
          backgroundColor: "rgba(255, 255, 255, 0.15)", // Translucent white button
          borderColor: "rgba(255, 255, 255, 0.6)",
          borderWidth: 1.5,
          width: "80%", // Pura width na lekar central focus button
          paddingVertical: 12, // Behtar height
          borderRadius: 25, // Round edges with high radius
          elevation: 5, // Android shadow effect
          shadowColor: "#000", // iOS shadow effects
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            color: "white",
            fontSize: 18,
            fontWeight: "600", // Semi-bold button text
            textTransform: "uppercase", // Clean look
          }}
        >
          Go to Counter
        </Text>
            
       
      </TouchableOpacity>
       
    </LinearGradient>
  );
}