"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { setAuth, clearAuth } from "@/redux/slices/authSlice";
import { jwtDecode } from "jwt-decode";

export default function SessionSync() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: any) => state.auth);
  const { data: session, status } = useSession();

  // prevent multiple dispatches
  const syncedRef = useRef(false);

  useEffect(() => {
    if (syncedRef.current) return;

    if (status === "authenticated" && session?.user?.accessToken) {
      const accessToken = session.user.accessToken;

      // if redux already has same token → skip
      if (user?.accessToken === accessToken) {
        syncedRef.current = true;
        return;
      }

      const decoded: any = jwtDecode(accessToken);

      dispatch(
        setAuth({
          user: {
            userId: decoded?.sub || "",
            role: session.user.role || "Visitor",
            accessToken,
            refreshToken: session.user.refreshToken || "",
          },
          expires: session.expires || "",
        }),
      );

      syncedRef.current = true;
    }

    if (status === "unauthenticated") {
      dispatch(clearAuth());
      syncedRef.current = false;
    }
  }, [session, status, dispatch, user]);

  return null;
}
