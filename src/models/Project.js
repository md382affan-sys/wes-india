import mongoose from "mongoose";
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true },
  summary: { type: String, default: "" },
  body: { type: String, default: "" },
  imageUrl: { type: String, default: "" },
  published: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.models.Project || mongoose.model("Project", projectSchema);
