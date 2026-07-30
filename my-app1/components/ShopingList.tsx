import { ReactNode } from 'react'; // 1. ReactNode import karein
import { Text, View, TouchableOpacity, Alert } from 'react-native';

type Props = {
    title?: string;
    count?: number;
    icon?: ReactNode;  
};

export default function ShopingList({ title = "Empty", count = 1, icon }: Props) {
    const handleDelete = () => {
        Alert.alert("Delete", "Are you sure you want to delete this item?", [
            {
                text: "Cancel",
                style: "cancel"
            },
            {
                text: "Delete",
                style: "destructive",
                onPress: () => {
                    Alert.alert("Deleted", "The item has been deleted.");
                }
            }
        ]);
    };

    return (
        <View
            style={{
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
                backgroundColor: "#676767",
                borderRadius: 20,
                width: "100%", 
                height: 100,
                marginBottom: 10,
            }}
        >

            <View style={{
                flexDirection:"row",
                alignItems:"center",
                gap:5
                
            }}>
               <View style={{padding:10 , backgroundColor:"#b9b4b4" , borderRadius:10 }}>
                 {icon}
               </View>

                <Text style={{ fontSize: 20, fontWeight: "bold", color:"white"}}>{title} {count}</Text>
            </View>

            <TouchableOpacity
                style={{ backgroundColor: "lightcoral", padding: 10, borderRadius: 5 }}
                onPress={handleDelete}
            >
                <Text style={{ fontSize: 10, fontWeight: "bold", color: "white" }}>Delete</Text>
            </TouchableOpacity>
        </View>
    );
}