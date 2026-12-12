import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["super-admin", "admin", "editor"], default: "editor" },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Admin || mongoose.model("Admin", adminSchema);
