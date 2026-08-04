import { Feather, MaterialIcons, Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: "#3056ff",
        headerShown: false,
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Octicons name="home" color={color} size={size} />
          ),
        
        }} 
      />
      <Tabs.Screen 
        name="brands" 
        options={{
          title: "Category",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="dashboard" color={color} size={size} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="profile" 
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" color={color} size={size} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="cart" 
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size }) => (
            <Feather name="shopping-cart" color={color} size={size} />
          ),
        }} 
      />
    </Tabs>
  );
}