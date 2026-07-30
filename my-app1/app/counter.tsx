import { Text , View , TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
export default function CounterScreen(){
    const router = useRouter();
 return(
  <View style={{
    flex:1,
    width:"100%",
    height:"100%",
    justifyContent:'center',
    alignContent:"center"
  }}>
         <Text style={{ textAlign: "center",  fontSize: 30 }} >This is Counter screen</Text>
               <TouchableOpacity onPress={() => router.navigate('/')} 
                   style={{
                       marginTop:10,
                       borderColor:'white',
                       borderWidth:2,
                       width:"auto",
                       padding:5
                   }}
                   >
                   <Text style={{ textAlign: "center", fontSize: 20 }} >Home</Text>
               </TouchableOpacity>
  </View>
 );
}