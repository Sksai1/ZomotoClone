npm install @react-navigation/native

npx expo install react-native-screens react-native-safe-area-context

npm install @react-navigation/native-stack

npm install react-native-vector-icons

npx expo install @expo/vector-icons

npm install axios

npm install react-native-maps

npx expo install expo-location to get the user’s GPS location

npm install react-native-razorpay

npm install firebase

npx expo install expo-dev-client



// import React, { useEffect, useState } from "react";
// import { View, StyleSheet, Button, TouchableOpacity , Text } from "react-native";
// import MapView, { Marker } from "react-native-maps";
// import * as Location from "expo-location";

// export default function MapScreen({ navigation , route }) {
//   const [region, setRegion] = useState(null);
//   const [selectedLocation, setSelectedLocation] = useState(null);

//   console.log('mapscreen',route.params.item)

//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== "granted") return;

//       let loc = await Location.getCurrentPositionAsync({});
//       setRegion({
//         latitude: loc.coords.latitude,
//         longitude: loc.coords.longitude,
//         latitudeDelta: 0.01,
//         longitudeDelta: 0.01,
//       });
//     })();
//   }, []);

//   const confirmLocation = () => {
//     navigation.navigate("payment", { location: selectedLocation ,  item: route.params.item,});
//   };

//   return (
//     <View style={styles.container}>
//       {region && (
//         <>
//           <MapView
//             style={styles.map}
//             region={region}
//             onPress={(e) => setSelectedLocation(e.nativeEvent.coordinate)}
//           >
//             {selectedLocation && (
//               <Marker coordinate={selectedLocation} title="Delivery Location" />
//             )}
//           </MapView>

//           {/* <Button title="Confirm Location" onPress={confirmLocation} /> */}

//           <TouchableOpacity style={styles.btn} onPress={confirmLocation}>
//             <Text style={styles.txt}>Confirm Location</Text>
//           </TouchableOpacity>
//         </>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   map: { flex: 1 },
//   btn : {
//     justifyContent : 'center',
//     alignItems : 'center',
//     height : '50'
//   },
//   txt : {
//     color : '#1dade1',
//     fontSize : 18
//   }
// });
