// import RazorpayCheckout from "react-native-razorpay";
// import axios from "axios";

// const handlePayment = async () => {
//   // 1️⃣ Create order from backend
//   const res = await axios.post("http://YOUR_IP:5000/create-order", {
//     amount: item.price,
//   });

//   const order = res.data;

//   const options = {
//     description: "Food Order",
//     currency: "INR",
//     key: "RAZORPAY_KEY_ID",
//     amount: order.amount,
//     order_id: order.id,
//     name: "Zomato Clone",
//     prefill: {
//       email: user.email,
//     },
//     theme: { color: "#ff2e63" },
//   };

//   RazorpayCheckout.open(options)
//     .then(async (data) => {
//       await verifyPayment(data);
//     })
//     .catch((error) => {
//       alert("Payment Failed");
//     });
// };