import { jsonError, jsonSuccess } from "@/lib/api";
export async function GET() { return jsonSuccess({ items: [], message: "Admin content API ready; database not connected" }); }
export async function POST() { return jsonError("Database integration required", 503); }
