import { Image, View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

function ItemScreen({navigation}) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>What would you like to eat?</Text>

      <TouchableOpacity style={styles.card} onPress={ () => navigation.navigate('itemCard',{category : 'burgers'}) }>
        <Image source={require("../../assets/burger.jpg")} style={styles.image} />
        <View style={styles.overlay}>
          <Text style={styles.title}>Burgers</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}  onPress={ () => navigation.navigate('itemCard',{category : 'drinks'}) }>
        <Image source={require("../../assets/drinks.jpg")} style={styles.image} />
        <View style={styles.overlay}>
          <Text style={styles.title}>Drinks</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}  onPress={ () => navigation.navigate('itemCard',{category : 'pizzas'}) }>
        <Image source={require("../../assets/pizza.jpg")} style={styles.image} />
        <View style={styles.overlay}>
          <Text style={styles.title}>Pizza</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}  onPress={ () => navigation.navigate('itemCard',{category : 'desserts'}) }>
        <Image source={require("../../assets/deserts.jpg")} style={styles.image} />
        <View style={styles.overlay}>
          <Text style={styles.title}>Desserts</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default ItemScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff5f7", // soft zomato pink bg
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ff2e63",
    marginTop: 20,
    marginHorizontal: 18,
    marginBottom: 10,
  },

  card: {
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },

  image: {
    width: "100%",
    height: 190,
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "rgba(0,0,0,0.35)", // dark glass overlay
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});