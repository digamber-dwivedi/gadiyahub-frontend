import { getSession } from "next-auth/react";
import type { NextApiRequest } from "next";
import { getToken } from "next-auth/jwt";

export async function getAuthToken(): Promise<string | null> {
  try {
    const session = await getSession();
    if (session?.user?.accessToken) return session.user.accessToken as string;

    if (typeof window !== "undefined") {
      const local = localStorage.getItem("authToken") || localStorage.getItem("token");
      if (local) return local;
      const match = document.cookie.match(/(?:^|;\s*)authToken=([^;]+)/);
      if (match) return decodeURIComponent(match[1]);
    }

    return null;
  } catch (err) {
    console.error("getAuthToken error:", err);
    return null;
  }
}

export async function getServerAuthToken(req: NextApiRequest): Promise<string | null> {
  try {
    const tk = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (tk && typeof tk.accessToken === "string") return tk.accessToken;
    return null;
  } catch (err) {
    console.error("getServerAuthToken error:", err);
    return null;
  }
}

export default getAuthToken;
