import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const COOKIE = "arkana_session";
const secret = () => {
  const value = process.env.JWT_SECRET;
  if (!value || value.length < 32) throw new Error("JWT_SECRET wajib diisi minimal 32 karakter");
  return new TextEncoder().encode(value);
};
export type SessionPayload = { sub:string; email:string; companyId:string; branchId?:string|null; roles:string[]; permissions:string[] };
export async function createSession(payload: SessionPayload) {
  return new SignJWT(payload as unknown as Record<string,unknown>).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret());
}
export async function readSession(): Promise<SessionPayload|null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try { const {payload}=await jwtVerify(token,secret()); return payload as unknown as SessionPayload; } catch { return null; }
}
export async function setSessionCookie(token:string) {
  (await cookies()).set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:28800});
}
export async function clearSessionCookie() { (await cookies()).delete(COOKIE); }
