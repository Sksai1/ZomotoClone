import React, { useEffect, useState } from "react";
import { Button, View, FlatList, Image, Text, StyleSheet, TouchableOpacity } from "react-native";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";

function ItemCards({route , navigation}) {

  const [data, setData] = useState([]);

  const { category } = route.params

  console.log('category',category)

  useEffect(()=>{

    async function getData() {
    let res = await axios.get(
      `https://free-food-menus-api-two.vercel.app/${category}`
    );
    setData(res.data);

  }
  getData()
  },[category])

  

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={ () => navigation.navigate('map' , { item})}>
      <Image source={{ uri: item.img }} style={styles.image} />

      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.dsc}
        </Text>

        <View style={styles.row}>
          <Text style={styles.price}>₹{item.price}</Text>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {item.rate}</Text>
          </View>
        </View>

        <Text style={styles.country}>{item.country}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Popular {category}</Text>
        {/* <Button title="Load Menu" onPress={getData} color="#ff2e63" /> */}
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default ItemCards;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff5f7",
    height: '100%'
  },

  header: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff2e63",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 180,
  },

  infoContainer: {
    padding: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  desc: {
    marginTop: 4,
    fontSize: 13,
    color: "#777",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff2e63",
  },

  ratingBadge: {
    backgroundColor: "#ff2e63",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  ratingText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },

  country: {
    marginTop: 6,
    fontSize: 12,
    color: "#999",
  },
});