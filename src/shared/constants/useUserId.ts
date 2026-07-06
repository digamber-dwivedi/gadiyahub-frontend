"use client";

import { useState, useEffect } from "react";
import { getSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  sub?: string;
  [key: string]: any;
}

export function useUserId() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserIdFromToken = async () => {
      try {
        const session = await getSession();
        if (!session) return;

        const accessToken = session.user?.accessToken as string | undefined;
        if (!accessToken) return;

        const decoded: DecodedToken = jwtDecode(accessToken);
        if (decoded.sub) {
          setUserId(decoded.sub);
        }
      } catch (error) {
        console.error("Failed to decode JWT:", error);
      }
    };

    fetchUserIdFromToken();
  }, []);

  return userId;
}
