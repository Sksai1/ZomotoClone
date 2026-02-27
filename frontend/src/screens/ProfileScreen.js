import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { auth, db } from "../firebase/config";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function ProfileScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", auth.currentUser.uid)
        );

        const snap = await getDocs(q);

        const userOrders = snap.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));

        setOrders(userOrders);
      } catch (err) {
        console.log("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // ✅ Delete Order with Confirmation
  const deleteOrder = (orderId) => {
    Alert.alert(
      "Delete Order",
      "Are you sure you want to delete this order?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "orders", orderId));

              // Remove instantly from UI
              setOrders((prev) =>
                prev.filter((order) => order.id !== orderId)
              );
            } catch (err) {
              console.log("Error deleting order:", err);
            }
          },
        },
      ]
    );
  };

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.item.img }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.item.name}</Text>
        <Text style={styles.price}>₹{item.item.price}</Text>

        {/* ✅ Proper Address Display */}
        <Text style={styles.location}>
          {[
            item.location?.street,
            item.location?.village,
            item.location?.city,
            item.location?.region,
            item.location?.country,
          ]
            .filter(Boolean)
            .join(", ")}
        </Text>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>

        {/* ✅ Delete Button */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteOrder(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>
        <Text style={styles.email}>{auth.currentUser?.email}</Text>
      </View>

      {/* Orders Section */}
      <Text style={styles.sectionTitle}>My Orders</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#ff2e63" />
      ) : orders.length === 0 ? (
        <Text style={styles.emptyText}>No orders yet 🍔</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff5f7",
    paddingTop: 50,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff2e63",
  },

  email: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginHorizontal: 18,
    marginBottom: 10,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#999",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 18,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  image: {
    width: 110,
    height: 110,
  },

  info: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff2e63",
    marginTop: 4,
  },

  location: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  statusBadge: {
    marginTop: 6,
    backgroundColor: "#ff2e63",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  deleteBtn: {
    marginTop: 6,
    backgroundColor: "#ff4d4f",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  deleteText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
