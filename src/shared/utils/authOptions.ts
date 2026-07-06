// src/app/api/auth/[...nextauth]/route.ts

import type { NextAuthOptions, User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import { jwtDecode } from "jwt-decode";

type TokenPayloadBackend = Record<string, any>;
export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },

  providers: [
    // ================= CREDENTIALS =================
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const res = await fetch(
          "https://api.gadiyadekhe.com/api/account/auth/login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              identifier: credentials?.email,
              password: credentials?.password,
            }),
          },
        );

        const result = await res.json();

        if (!res.ok || !result?.succeeded) {
          throw new Error(result?.messages?.[0] || "Login failed");
        }

        const accessToken = result.data.accessToken;
        const refreshToken = result.data.refreshToken;

        const decoded = jwtDecode<TokenPayloadBackend>(accessToken);

        return {
          userRole:
            decoded[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ],
          accessToken,
          refreshToken,
        } as unknown as User;
      },
    }),

    // ================= GOOGLE =================
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,

      async profile(profile: any, tokens: any) {
        const googleToken = tokens?.id_token ?? tokens?.access_token;

        const response = await fetch(
          "https://api.gadiyadekhe.com/api/account/auth/google-login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ accessToken: googleToken }),
          },
        );

        const result = await response.json();
        if (!response.ok || !result?.succeeded) {
          throw new Error("Google login failed");
        }

        const appAccessToken = result.data.accessToken;
        const appRefreshToken = result.data.refreshToken;

        const decodedBackend = jwtDecode<TokenPayloadBackend>(appAccessToken);

        return {
          id: profile.sub, // ✅ ADDED (FIX)
          role: decodedBackend[
            "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
          ],
          accessToken: appAccessToken,
          refreshToken: appRefreshToken,
        } as unknown as User;
      },
    }),

    // ================= FACEBOOK =================
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,

      async profile(profile: any, tokens: any) {
        const facebookToken = tokens?.access_token;

        if (!facebookToken) {
          throw new Error("No Facebook access token");
        }

        // 🔥 Call backend
        const response = await fetch(
          "https://api.gadiyadekhe.com/api/account/auth/facebook-auth",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              accessToken: facebookToken,
            }),
          },
        );

        const result = await response.json();

        // 🔴 IMPORTANT: log backend error
        if (!response.ok || !result?.succeeded) {
          console.error("Facebook backend error:", result);
          throw new Error("Facebook login failed");
        }

        const appAccessToken = result.data.accessToken;
        const appRefreshToken = result.data.refreshToken;

        const decoded: any = jwtDecode(appAccessToken);

        return {
          id: decoded.sub || profile.id,
          role:
            decoded[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ] || "Visitor",
          accessToken: appAccessToken,
          refreshToken: appRefreshToken,
        } as any;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // 🔹 First login
      if (user) {
        token.role = user.role || "Visitor";
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }

      // 🔥 Dealer token replace
      if (trigger === "update" && session?.newToken) {
        token.accessToken = session.newToken;

        try {
          const decoded: any = jwtDecode(session.newToken);
          token.role =
            decoded?.[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ] || token.role;
        } catch {}
      }

      return token;
    },

    async session({ session, token }) {
      session.user = {
        role: token.role || "Visitor",
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
      };

      return session;
    },
  },
};
