import mongoose from "mongoose";
const programmeSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true },
  summary: { type: String, default: "" },
  body: { type: String, default: "" },
  published: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.models.Programme || mongoose.model("Programme", programmeSchema);
