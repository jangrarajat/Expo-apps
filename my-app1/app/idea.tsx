import { Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";


export default function IdeaScreen() {
    const router = useRouter();
    return (
        <View style={{
            flex: 1,
            width: "100%",
            height: "100%",
            justifyContent: 'center',
            alignContent: "center",
            backgroundColor: "gray"
        }}>


            <Text style={{ textAlign: "center", color: "white", fontSize: 30 }} >This is Idea screen</Text>
            <TouchableOpacity onPress={() => router.navigate('/counter')} 
                style={{
                    marginTop:10,
                    borderColor:'white',
                    borderWidth:2,
                    width:"auto",
                    padding:5
                }}
                >
                <Text style={{ textAlign: "center", color: "white", fontSize: 20 }} >Counter</Text>
            </TouchableOpacity>
        </View>
    );
}