import { StyleSheet, Text, View } from "react-native";

export default function BrandsScreen(){
  return(
    <View style={style.mainContainer}>
        <Text>
          This is CatogeryScreen
        </Text>
    </View>
  );
}


const style = StyleSheet.create({
   mainContainer:{
    width:"100%",
    height:"100%",
    justifyContent:"center",
    alignItems:"center"
   }
})