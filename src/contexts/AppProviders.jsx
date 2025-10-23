import React from "react";
import { SidebarProvider } from "./SideBarContext";
import { ThemeProvider } from "./ThemeProvider";

export default function AppProviders({ children }) {
  return (
    <>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <SidebarProvider>{children}</SidebarProvider>
      </ThemeProvider>
    </>
  );
}
