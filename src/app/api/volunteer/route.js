import { z } from "zod";
import { jsonError, jsonSuccess } from "@/lib/api";
import { connectDB } from "@/lib/mongodb";
import Volunteer from "@/models/Volunteer";
const schema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(200), message: z.string().trim().max(5000).optional() });
export async function POST(request) {
  try {
    const result = schema.safeParse(await request.json());
    if (!result.success) return jsonError("Invalid volunteer registration", 422);
    if (!process.env.MONGODB_URI) return jsonSuccess({ stored: false, reason: "Database not configured" }, 202);
    await connectDB();
    const record = await Volunteer.create(result.data);
    return jsonSuccess({ id: record.id }, 201);
  } catch {
    return jsonError("Unable to process volunteer registration", 500);
  }
}
