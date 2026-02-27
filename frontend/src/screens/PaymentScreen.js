import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import axios from "axios";
import { auth, db } from "../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function PaymentScreen({ route, navigation }) {
  const { item, location } = route.params;
  const [loading, setLoading] = useState(false);

  const API_URL = ''; // 🔴 change to your backend URL

  const handlePayment = async () => {
    try {
      setLoading(true);

      // 1️⃣ Create order from backend
      const { data } = await axios.post(`${API_URL}/create-order`, {
        amount: item.price,
      });

      const options = {
        description: item.name,
        image: item.img,
        currency: "INR",
        key: '', 
        amount: data.amount,
        name: "Zomato Clone",
        order_id: data.id,
        prefill: {
          email: auth.currentUser.email,
          contact: "9999999999",
          name: auth.currentUser.email,
        },
        theme: { color: "#ff2e63" },
      };

      // 2️⃣ Open Razorpay checkout
      const paymentData = await RazorpayCheckout.open(options);

      // 3️⃣ Verify payment from backend
      await axios.post(`${API_URL}/verify-payment`, {
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
        billingDetails: {
          email: auth.currentUser.email,
        },
      });

      // 4️⃣ Save order to Firestore
      await addDoc(collection(db, "orders"), {
        userId: auth.currentUser.uid,
        item: {
          name: item.name,
          price: item.price,
          img: item.img,
        },
        location: location,
        status: "confirmed",
        createdAt: serverTimestamp(),
      });

      Alert.alert("🎉 Success", "Payment successful & Order placed!");

    //   const formattedAddress = {
    //   street: place.street,
    //   village: place.subregion,
    //   city: place.city,
    //   region: place.region,
    //   country: place.country,
    // };
      navigation.navigate("profile",{
        location: location,
      });

    } catch (err) {
      console.log(err);
      Alert.alert("Payment Failed", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Confirm Your Order</Text>

      <View style={styles.card}>
        <Image source={{ uri: item.img }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>₹{item.price}</Text>

         <Text style={styles.location}>
          {[
            location?.street,
            location?.village,
            location?.city,
            location?.region,
            location?.country,
          ]
            .filter(Boolean)
            .join(", ")}
        </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.payBtn} onPress={handlePayment}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payText}>Pay ₹{item.price}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff5f7",
    padding: 20,
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ff2e63",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  image: {
    width: "100%",
    height: 200,
  },

  info: {
    padding: 16,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ff2e63",
    marginTop: 6,
  },

  location: {
    marginTop: 8,
    fontSize: 13,
    color: "#777",
  },

  payBtn: {
    marginTop: 30,
    backgroundColor: "#ff2e63",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
  },

  payText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
});