import mongoose from "mongoose";

const supermarketSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a supermarket name"],
      trim: true,
    },
    logo: {
      type: String,
      default: "/placeholder.svg",
    },
    description: {
      type: String,
      trim: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    deliveryTime: {
      type: String,
      default: "30-45 min",
    },
    deliveryFee: {
      type: Number,
      min: 0,
      default: 0,
    },
    minOrder: {
      type: Number,
      min: 0,
      default: 0,
    },
    categories: [
      {
        type: String,
      },
    ],
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Supermarket", supermarketSchema);
