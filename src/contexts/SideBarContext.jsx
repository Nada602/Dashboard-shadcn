
import { createContext, useState,useContext } from "react";



const sidebarContext=createContext();

export function SidebarProvider({ children }) {

    const [isOpen,setIsOpen]=useState(true);


  return <sidebarContext.Provider value={{isOpen,setIsOpen}}>
    {children}
    </sidebarContext.Provider>;
}

export function useSidebar(){

  return (useContext(sidebarContext));
}