import jwt, { SignOptions } from "jsonwebtoken";
import { StringValue } from "ms";
import { AuthUser } from "@/types";

const SECRET = process.env.JWT_SECRET as string;

export function signToken(
  payload: AuthUser,
  expiresIn: StringValue = "1d"
): string {
  const options: SignOptions = { expiresIn };
  return jwt.sign(payload, SECRET, options);
}

export function verifyToken(token: string): AuthUser {
  const decoded = jwt.verify(token, SECRET);
  return decoded as AuthUser;
}

export function isUserLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return document.cookie.includes("auth_token=");
}
