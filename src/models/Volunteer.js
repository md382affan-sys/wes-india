import mongoose from "mongoose";
const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  message: { type: String, default: "", trim: true },
  status: { type: String, enum: ["new", "in-review", "approved", "rejected"], default: "new" },
}, { timestamps: true });
export default mongoose.models.Volunteer || mongoose.model("Volunteer", volunteerSchema);
