import bcrypt from "bcryptjs";
import { z } from "zod";
import { jsonError, jsonSuccess } from "@/lib/api";
import { signAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
const schema = z.object({ email: z.string().email(), password: z.string().min(12).max(128) });
export async function POST(request) {
  const result = schema.safeParse(await request.json());
  if (!result.success) return jsonError("Invalid credentials", 422);
  if (!process.env.MONGODB_URI) return jsonError("Database not configured", 503);
  try {
    await connectDB();
    const admin = await Admin.findOne({ email: result.data.email, active: true }).select("+passwordHash");
    if (!admin || !(await bcrypt.compare(result.data.password, admin.passwordHash))) return jsonError("Invalid credentials", 401);
    const token = signAdminSession({ sub: admin.id, role: admin.role });
    return jsonSuccess({ token, role: admin.role });
  } catch {
    return jsonError("Authentication unavailable", 500);
  }
}
