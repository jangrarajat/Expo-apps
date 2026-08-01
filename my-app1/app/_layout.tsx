import { Feather, Fontisto } from "@expo/vector-icons";
import { Tabs } from "expo-router";
export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{
        title: "Shoping list",
         headerShown:false,
        tabBarIcon: ({color , size}) => (
           <Feather name="list" size={size} color={color}/>
  )
      }} />
      <Tabs.Screen name="idea" options={{
        title: "idea",
         headerShown:false,
        tabBarIcon: ({color , size}) => {
          return <Fontisto name="lightbulb" size={size} color={color} />
        }
      }} />
      <Tabs.Screen name="counter" options={{
        title: "Counter",
        headerShown:false,
        tabBarIcon: ({color , size}) => (
         <Feather name="clock" size={size} color={color} />
  )
      }} />
    </Tabs>
  );
}
