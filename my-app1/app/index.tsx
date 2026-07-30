import { ScrollView, View } from "react-native";
import ShopingList from "../components/ShopingList";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
export default function Index() {
 return (
  <View>

<View style={{
 flexDirection:"row",
 justifyContent:"center"
}}>
    <Link href="/counter" style={{
    textAlign: "center",
    backgroundColor: "orange",
    padding: 10
   }}>Go to the Counter
   </Link>

   <Link href="/idea" style={{
    textAlign: "center",
    backgroundColor: "green",
    padding: 10
   }}>Go to the idea
   </Link>
</View>

   <ScrollView
    contentContainerStyle={{
     flexGrow: 1,
     alignItems: "center",

     padding: 5
    }}
    style={{ width: "100%" }}
   >

    <ShopingList
     title="Coffee"
     count={2}
     icon={<Ionicons name="cafe" size={24} color="#6F4E37" />}
    />
    <ShopingList
     title="Burger"
     count={1}
     icon={<MaterialCommunityIcons name="hamburger" size={24} color="#D35400" />}
    />


   </ScrollView>
  </View>
 );
}