import { jsonSuccess } from "@/lib/api";
export async function GET() {
  return jsonSuccess({ status: "ok", database: process.env.MONGODB_URI ? "configured" : "not-configured" });
}
