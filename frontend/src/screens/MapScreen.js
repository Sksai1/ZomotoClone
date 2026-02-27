import React, { useEffect, useState } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";

export default function MapScreen({ navigation, route }) {
  const [region, setRegion] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      let loc = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    })();
  }, []);

  const confirmLocation = async () => {
  if (!selectedLocation) return;

  const address = await Location.reverseGeocodeAsync(selectedLocation);

  if (address.length > 0) {
    const place = address[0];

    const formattedAddress = {
      street: place.street,
      village: place.subregion,
      city: place.city,
      region: place.region,
      country: place.country,
    };

    navigation.navigate("payment", {
      location: formattedAddress,
      item: route.params.item,
    });
  }
};

  if (!region) return null; // wait until location loads

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}  // ✅ important fix
        onPress={(e) => setSelectedLocation(e.nativeEvent.coordinate)}
      >
        {selectedLocation && (
          <Marker coordinate={selectedLocation} title="Delivery Location" />
        )}
      </MapView>

      <TouchableOpacity style={styles.btn} onPress={confirmLocation}>
        <Text style={styles.txt}>Confirm Location</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },

  btn: {
    position: "absolute",   // ✅ visible button
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#ff2e63",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  txt: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});