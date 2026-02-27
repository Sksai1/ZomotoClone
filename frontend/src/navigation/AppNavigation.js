import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import RegisterScreen from "../screens/RegisterScreen"
import LoginScreen from "../screens/LoginScreen"
import IntroScreen from "../screens/IntroScreen"
import ItemScreen from "../screens/ItemsScreen"
import MapScreen from "../screens/MapScreen"
import ProfileScreen from "../screens/ProfileScreen"
import ItemCards from "../Components/ItemCards"
import PaymentScreen from "../screens/PaymentScreen"
import { Ionicons } from "@expo/vector-icons"
const stack = createNativeStackNavigator()
function AppNavigation(){
    return(
        <NavigationContainer>
            <stack.Navigator>
                <stack.Screen
                 name="intro" 
                 component={IntroScreen} 
                 options={ {headerShown : false}}
                 />

                <stack.Screen 
                name="login" 
                component={LoginScreen} 
                options={{headerShown : false}}
                />

                <stack.Screen 
                name="register" 
                component={RegisterScreen} 
                options={{headerShown : false}}
                />

                <stack.Screen
                name="itemScreen"
                component={ItemScreen}
                options={{
                    title: "Item List",
                    headerTitleAlign: "center",
                    headerStyle: {
                    backgroundColor: "#fff5f7",
                    elevation: 0, // remove shadow (Android)
                    shadowOpacity: 0, // remove shadow (iOS)
                    },
                    headerTitleStyle: {
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#ef4141",
                    },
                }}
                />

                <stack.Screen 
                name="map" 
                component={MapScreen} 
                options={{
                    title: "maps",
                    headerTitleAlign: "center",
                    headerStyle: {
                    backgroundColor: "#fff5f7",
                    elevation: 0, // remove shadow (Android)
                    shadowOpacity: 0, // remove shadow (iOS)
                    },
                    headerTitleStyle: {
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#ef4141",
                    },
                }}
                 />

                <stack.Screen name="profile" component={ProfileScreen} options={{headerShown : false}}/>

                <stack.Screen 
                name="itemCard" 
                component={ItemCards}  
                options={{
                    title: "Items",
                    headerTitleAlign: "center",
                    headerStyle: {
                    backgroundColor: "#fff5f7",
                    elevation: 0, // remove shadow (Android)
                    shadowOpacity: 0, // remove shadow (iOS)
                    },
                    headerTitleStyle: {
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#ef4141",
                    },
                }}
                />

                <stack.Screen 
                name='payment' 
                component={PaymentScreen}   
                options={{
                    title: "payment",
                    headerTitleAlign: "center",
                    headerStyle: {
                    backgroundColor: "#fff5f7",
                    elevation: 0, // remove shadow (Android)
                    shadowOpacity: 0, // remove shadow (iOS)
                    },
                    headerTitleStyle: {
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#ef4141",
                    },
                }}
                />
                
            </stack.Navigator>

        </NavigationContainer>
    )
}

export default AppNavigation