import { z } from "zod";
import { jsonError, jsonSuccess } from "@/lib/api";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";
const schema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(200), message: z.string().trim().min(5).max(5000) });
export async function POST(request) {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);
    if (!result.success) return jsonError("Invalid contact enquiry", 422);
    if (!process.env.MONGODB_URI) return jsonSuccess({ stored: false, reason: "Database not configured" }, 202);
    await connectDB();
    const record = await Contact.create(result.data);
    return jsonSuccess({ id: record.id }, 201);
  } catch (error) {
    return jsonError("Unable to process contact enquiry", 500);
  }
}
