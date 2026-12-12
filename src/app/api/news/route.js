import { jsonSuccess } from "@/lib/api";
export async function GET() { return jsonSuccess({ items: [], published: true, message: "No demo news articles are published" }); }
