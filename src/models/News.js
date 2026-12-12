import mongoose from "mongoose";
const newsSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true },
  summary: { type: String, default: "" },
  body: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  publishedAt: { type: Date, default: null },
}, { timestamps: true });
export default mongoose.models.News || mongoose.model("News", newsSchema);
