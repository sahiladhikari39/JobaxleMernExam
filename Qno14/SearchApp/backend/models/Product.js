import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number
});

// IMPORTANT for large data search
productSchema.index({ name: 1 });

export default mongoose.model("Product", productSchema);