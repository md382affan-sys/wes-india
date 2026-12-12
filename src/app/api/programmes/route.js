import { jsonSuccess } from "@/lib/api";
export async function GET() { return jsonSuccess({ items: [], published: true, message: "No placeholder data is published" }); }
