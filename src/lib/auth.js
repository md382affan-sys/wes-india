import jwt from "jsonwebtoken";

export function signAdminSession(payload) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "8h", issuer: "wes-india" });
}

export function verifyAdminSession(token) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  return jwt.verify(token, process.env.JWT_SECRET, { issuer: "wes-india" });
}
