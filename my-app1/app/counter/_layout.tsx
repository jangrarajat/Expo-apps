import { AntDesign } from "@expo/vector-icons";
import { Link, Stack } from "expo-router";
import { Pressable } from "react-native";
export default function Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title:"Counter" , 
                headerRight: () => {
                    return (
                       <Link href="./counter/history" asChild>
                        <Pressable hitSlop={40}>
                        <AntDesign name="history" size={24}  />
                        </Pressable>
                       </Link>
                    )
                }
            }} />
            <Stack.Screen name="history" />
        </Stack>
    )
}