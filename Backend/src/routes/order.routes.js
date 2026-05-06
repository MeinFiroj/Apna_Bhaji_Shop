import express from "express";
import { orderModel } from "../models/order.model.js";

const router = express.Router()

// Email Validator function
const emailValidator = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Phone Number Validator function
export const phoneValidator = (phoneNumber) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phoneNumber);
};

// Routes
router.post('/create', async (req, res) => {
    const { customerName, phoneNumber, email, address, landmark, deliveryNotes, items } = req.body;

    if (!customerName || !phoneNumber || !email || !address || !items) {
        return res.json({
            success: false, message: "Please enter valid information to order"
        });
    }

    if (!emailValidator(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    if (!phoneValidator(phoneNumber)) {
        return res.status(400).json({
            success: false,
            message: "Enter valid 10-digit phone number"
        });
    }

    

    try {
        await orderModel.create({
            customerName, phoneNumber, email, address, landmark, deliveryNotes, items
        })
        res.json({ success: true, message: "Order placed" });

    } catch (error) {
        console.log(error)
        res.json({
            success: false, message: "Failed to place order", error: error.message
        })
    }

})






export default router;