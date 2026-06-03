const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      
    },
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    discountPrice: {
      type: Number
    },
    stock: {
      type: Number,
      default: 0
    },
    category: {
      type: String,
      required: true
    },
    images: {
      type: String
    },
    isActive: {
      type: Boolean,
      default: true,
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model("Product", productSchema);
