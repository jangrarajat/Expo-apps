  import { Ionicons } from "@expo/vector-icons"; // Modern Trash Icon ke liye
import { ReactNode } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

  type Props = {
    id: string;
    title?: string;
    count?: number;
    icon?: ReactNode;
    deleteProduct:(id:string ) => void;
  };

  export default function ShopingList({id , title = "Empty", count = 1, icon , deleteProduct }: Props) {
    const handleDelete = () => {
      Alert.alert("Delete", "Are you sure you want to delete this item?", [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteProduct(id);
            Alert.alert("Deleted", "The item has been deleted.");
          },
        },
      ]);
    };

    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between", // Items ko proper spacing dene ke liye
          alignItems: "center",
          backgroundColor: "rgba(98, 41, 41, 0.08)", // Modern Glassmorphism card
          borderColor: "rgba(255, 255, 255, 0.15)",
          borderWidth: 1,
          borderRadius: 16,
          width: "100%",
          paddingHorizontal: 16,
          paddingVertical: 14,
          marginBottom: 12,
          // Card elevation & subtle shadows
          elevation: 2,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }}
      >
        {/* Left Section: Icon & Title Info */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
          }}
        >
          {/* Icon Container with subtle highlight */}
          <View
            style={{
              padding: 10,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              borderRadius: 12,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {icon}
          </View>

          {/* Title & Count */}
          <View style={{ flexDirection: "column" }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#ffffff",
                letterSpacing: 0.3,
              }}
            >
              {title}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "#94a3b8", // Subtitle gray color for count
                marginTop: 2,
              }}
            >
              Quantity: {count}
            </Text>
          </View>
        </View>

        {/* Right Section: Delete Button */}
        <TouchableOpacity
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.2)", // Subtle Red background
            borderColor: "#ef4444",
            borderWidth: 1,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
          activeOpacity={0.7}
          onPress={handleDelete}
        >
          <Ionicons name="trash-outline" size={16} color="#ef4444" />
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: "#ef4444",
            }}
          >
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    );
  }