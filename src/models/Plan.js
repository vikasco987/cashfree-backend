import mongoose from "mongoose";

const planSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, required: true, unique: true },
  price: Number,
  features: [String],
});

export default mongoose.models.Plan || mongoose.model("Plan", planSchema);
