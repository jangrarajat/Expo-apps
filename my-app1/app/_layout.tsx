import { Tabs } from "expo-router";
import { Feather , Fontisto } from "@expo/vector-icons";
export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{
        title: "Shoping list",
        tabBarIcon: ({color , size}) => (
           <Feather name="list" size={size} color={color}/>
  )
      }} />
      <Tabs.Screen name="idea" options={{
        title: "idea",
        tabBarIcon: ({color , size}) => {
          return <Fontisto name="lightbulb" size={size} color={color} />
        }
      }} />
      <Tabs.Screen name="counter" options={{
        title: "Counter",
        tabBarIcon: ({color , size}) => (
         <Feather name="clock" size={size} color={color} />
  )
      }} />
    </Tabs>
  );
}
