import React from "react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import SideBar from "../common/sidebar/SideBar";
import { ThemeProvider } from "../../contexts/ThemeProvider";
import AppProviders from "@/contexts/AppProviders";
import { useSidebar } from "@/contexts/SideBarContext";
function LayoutContent() {
  const { isOpen, setIsOpen } = useSidebar(); 

  return (
    <div className="">
      <SideBar setIsOpen={setIsOpen} isOpen={isOpen} />
      <div className={`flex flex-col ${isOpen ? "ps-60" : "ps-[60px]"}`}>
        <Header />
        <Outlet />
      </div>
    </div>
  );
}

export default function Layout() {
  return (
    <AppProviders>
      <LayoutContent /> 
    </AppProviders>
  );
}
