import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  // Customer Info
  customerName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },

  // Delivery Info
  address: { type: String, required: true },
  landmark: String,
  deliveryNotes: String,

  // Order Info
  items: [
    {
      itemId: String,
      itemName: String,
      quantity: Number,
      unit: String,
      price: Number,
    },
  ],
  totalPrice: Number,

  // Status
  status: { type: String, enum: ["pending", "confirmed", "delivered", "cancelled"], default: "pending" },
  orderDate: { type: Date, default: Date.now },
});

export const orderModel = mongoose.model('orders', orderSchema)