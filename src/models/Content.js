import mongoose from "mongoose";
const contentSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true },
  type: { type: String, enum: ["page", "homepage"], required: true },
  title: { type: String, trim: true },
  body: { type: String, default: "" },
  published: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.models.Content || mongoose.model("Content", contentSchema);
