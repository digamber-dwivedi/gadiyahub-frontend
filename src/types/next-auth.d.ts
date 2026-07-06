// src/types/next-auth.d.ts  (or /types/next-auth.d.ts)

import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      role: string;
      accessToken?: string;
      refreshToken?: string;
    };
  }

  interface User extends DefaultUser {
    role: string;
    accessToken?: string;
    refreshToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    accessToken?: string;
    refreshToken?: string;
  }
}
