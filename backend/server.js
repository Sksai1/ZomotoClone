require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ RAZORPAY INSTANCE
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ✅ HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ message: "Razorpay Payment Server is running" });
});

// ✅ CREATE ORDER
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const options = {
      amount: amount * 100, // amount in paise (₹1 = 100 paise)
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        // Optional: Add order metadata
        description: "Product Purchase",
      },
    };

    const order = await razorpay.orders.create(options);

    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ error: "Order creation failed" });
  }
});

// ✅ VERIFY PAYMENT
app.post("/verify-payment", (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      billingDetails,
    } = req.body;

    // Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        error: "Missing payment parameters",
      });
    }

    // Generate signature for verification
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    // Compare signatures
    const isValid = expectedSignature === razorpay_signature;

    if (isValid) {
      // ✅ Payment verified successfully
      console.log("✅ Payment verified:", {
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
        billing: billingDetails,
      });

      // TODO: Save order to database
      // TODO: Send confirmation email
      // TODO: Update inventory

      res.json({
        success: true,
        message: "Payment verified successfully",
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
      });
    } else {
      // ❌ Invalid signature
      console.error("❌ Payment verification failed");
      res.status(400).json({
        success: false,
        error: "Payment verification failed",
      });
    }
  } catch (err) {
    console.error("Verification error:", err);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

// ✅ FETCH PAYMENT DETAILS (Optional - for order tracking)
app.get("/payment/:paymentId", async (req, res) => {
  try {
    const payment = await razorpay.payments.fetch(req.params.paymentId);
    res.json(payment);
  } catch (err) {
    console.error("Payment fetch error:", err);
    res.status(500).json({ error: "Failed to fetch payment details" });
  }
});

// ✅ WEBHOOK ENDPOINT (Optional - for real-time updates)
app.post("/webhook", (req, res) => {
  try {
    const webhookSignature = req.headers["x-razorpay-signature"];
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error("Webhook secret not configured");
      return res.status(500).json({ error: "Webhook not configured" });
    }

    const body = JSON.stringify(req.body);

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(body)
      .digest("hex");

    if (expectedSignature === webhookSignature) {
      // Valid webhook event
      const event = req.body.event;
      const payload = req.body.payload;

      console.log("Webhook Event:", event);

      switch (event) {
        case "payment.captured":
          // Payment successful
          console.log("Payment captured:", payload.payment.entity.id);
          // TODO: Update order status in database
          break;

        case "payment.failed":
          // Payment failed
          console.log("Payment failed:", payload.payment.entity.id);
          // TODO: Handle failed payment
          break;

        case "order.paid":
          // Order paid
          console.log("Order paid:", payload.order.entity.id);
          break;

        default:
          console.log("Unhandled event:", event);
      }

      res.json({ status: "ok" });
    } else {
      console.error("Invalid webhook signature");
      res.status(400).json({ error: "Invalid signature" });
    }
  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).json({ error: "Webhook processing failed" });
  }
});

// ✅ ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// ✅ START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT,"0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
