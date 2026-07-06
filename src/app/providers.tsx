"use client";
import React from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { SessionProvider } from "next-auth/react";
import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "@/redux/store";
import SessionSync from "./sessionsync";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider refetchInterval={0} refetchOnWindowFocus={false}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <SessionSync />
          {children}
        </PersistGate>
      </Provider>
    </SessionProvider>
  );
}
