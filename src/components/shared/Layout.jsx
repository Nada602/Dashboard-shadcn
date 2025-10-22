import React from "react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import SideBar from "../common/sidebar/SideBar";
import { ThemeProvider } from "../ui/ThemeProvider";
export default function Layout() {
  const [isOpen,setIsOpen]=useState(true)
  return (
    <ThemeProvider  defaultTheme="light" storageKey="vite-ui-theme">
    <div className="">
      <SideBar setIsOpen={setIsOpen} isOpen={isOpen} />

      <div className={`flex flex-col  ${isOpen ? "ps-[240px]":"ps-[60px]"}`}>
        <Header  />
        <Outlet />
      </div>
    </div>
    </ThemeProvider>
  );
}
