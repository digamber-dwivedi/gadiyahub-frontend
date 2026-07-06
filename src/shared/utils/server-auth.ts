import { cookies } from "next/headers";

import { AuthUser } from "@/types";
import { verifyToken } from "./auth";

export async function getUserFromCookie(): Promise<AuthUser | null> {
  const token = (await cookies()).get("auth_token")?.value;
  if (!token) return null;

  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}
