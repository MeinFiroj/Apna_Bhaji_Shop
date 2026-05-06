import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: ["vegetable", "non-vegetable", "fruits", "groceries"],
        lowercase: true
    },
    image: {
        type: String,
        required: true
    },
    weightOptions: [
        {
            _id: false,
            weight: {
                type: String,
                required: true,
                trim: true
                // Examples: "500g", "1kg", "2kg", "250ml"
            },
            rate: {
                type: Number,
                required: true,
                min: 0
            },
            stock: {
                type: Number,
                required: true,
                default: 0,
                min: 0
            }
        }
    ],
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

export const productModel = mongoose.model('products', productSchema);