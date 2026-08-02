import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { ScrollView, Text, TextInput, View } from "react-native";
import ShopingList from "../components/ShopingList";
// 1. LinearGradient import karein
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";

type ShopingLIstItemType = {
   id: string;
   name: string;
}

const initialList: ShopingLIstItemType[] = [
   { id: "1", name: "rajat" },
   { id: "2", name: "mahi" },
]



export default function Index() {
   const [shopingList, setShopingList] = useState<ShopingLIstItemType[]>(initialList)
   const [value, setVlaue] = useState("")

   const addNewProduct = () => {
      if (value) {
         let newList = [...shopingList, { id: new Date().toTimeString(), name: value }]
         setShopingList(newList)
         setVlaue("")
      }
   }

   const deleteProduct = (id:string) => {
      let newList = shopingList.filter((item)=> item.id !== id)
      setShopingList(newList)
   }

   return (
      // 2. Main container ko LinearGradient me wrap kiya
      <LinearGradient
         colors={["#004cff", "#1a5fcf", "#0f172a"]} // Modern dark Slate theme
         start={{ y: 0, x: 0 }}
         end={{ x: 1, y: 1 }}
         style={{ flex: 1 }}
      >
         {/* Safe Area padding & Header area */}
         <View style={{ paddingTop: 60, paddingHorizontal: 20, paddingBottom: 10 }}>
            <Text style={{ fontSize: 28, fontWeight: "bold", color: "#fff", textAlign: "center" }}>
               Shopping List
            </Text>
         </View>

         {/* Navigation Buttons (Modern Card Design) */}
         <View
            style={{
               flexDirection: "row",
               justifyContent: "center",
               gap: 12,
               paddingHorizontal: 20,
               marginVertical: 15,
            }}
         >
            <Link
               href="/counter"
               style={{
                  flex: 1,
                  textAlign: "center",
                  backgroundColor: "#16eaf9", // Modern Orange
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                  color: "#ffffff",
                  fontWeight: "600",
                  fontSize: 15,
                  overflow: "hidden", // Android par border radius render ke liye
                  elevation: 3,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
               }}
            >
               Go to Counter
            </Link>

            <Link
               href="/idea"
               style={{
                  flex: 1,
                  textAlign: "center",
                  backgroundColor: "#10aeb9", // Modern Emerald Green
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                  color: "#ffffff",
                  fontWeight: "600",
                  fontSize: 15,
                  overflow: "hidden",
                  elevation: 3,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
               }}
            >
               Go to Idea
            </Link>
         </View>
         <View
            style={{
               margin: "auto",
               width: "90%",
               backgroundColor: "white",
               borderRadius: 5,
               marginBottom: 10,
               borderWidth: 2,
               borderColor: "gray",
               flexDirection: "row",
               alignItems: "center",
               gap: 5,

            }}
         >
            <TextInput
               value={value}
               onChangeText={setVlaue}
               placeholder="Typing......."
               onSubmitEditing={addNewProduct}
               returnKeyType="done"
               style={{
                  borderColor: "white",
                  marginTop: 10,
                  color: "gray",
                  height: 20,
                  paddingLeft: 10,
                  width: "90%",
                  fontSize: 20,
                  borderRadius: 5,
                  marginBottom: 10


               }} />
            {value !== "" && (

               <AntDesign
                  style={{ color: "gray" }}
                  onPress={() => setVlaue("")}
                  name="close-circle" size={25} />
            )}
         </View>
         {/* Main Content Area */}

         <ScrollView
            contentContainerStyle={{
               flexGrow: 1,
               alignItems: "center",
               paddingHorizontal: 20,
               paddingBottom: 20,
            }}
            style={{ width: "100%" }}
            showsVerticalScrollIndicator={false}
         >
            {
               shopingList.map((list, i) => (

                  <ShopingList
                     key={list.id}
                     title={list.name}
                     id={list.id}
                     deleteProduct={()=>deleteProduct(list.id)}
                     count={2}
                     icon={<Ionicons name="cafe" size={24} color="#D97706" />}
                  />
               ))
            }

         </ScrollView>
      </LinearGradient>
   );
}