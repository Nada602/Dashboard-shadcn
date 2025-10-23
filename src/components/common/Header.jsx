import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  LogOut,
  Moon,
  Settings,
  User,
  Sun,
  Search,
  SunDim,
  SunIcon,
  MoonIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { fetchUsers } from "@/api";
import { Button } from "../ui/button";
import { useTheme } from "../../contexts/ThemeProvider";
export default function Header() {
  const [users, setUsers] = useState([]);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
        
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    getUser();
  }, []);

  

  return (
    <>
      <div className=" flex p-6 w-full m-auto  items-center shadow-xs  h-16  ">
        <div className="w-4xl rounded-3xl  flex gap-1 items-center  bg-gray-200 border-gray-500  px-5 py-2">
          <Search color="black" size={20} className="cursor-pointer" />
          <input
            className="focus:border-white bg-inherit focus:outline-0 me-auto w-full dark:text-black"
            type="text"
            name="search"
            id="search"
            aria-label="sreach input"
            placeholder="Search..."
          />
        </div>

        <div className="ms-auto mr-3 flex gap-4 justify-center items-center">
          {/* theme */}
          <Button
            className="cursor-pointer"
            size="icon"
            variant="outline"
            onClick={() => {
              console.log(theme);
              setTheme(theme === "dark" ? "light" : "dark");
            }}
          >
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
            <span className="sr-only">Theme Button</span>
          </Button>

          {/* dropdown menu */}
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="cursor-pointer">
                <AvatarImage src={users[1]?.picture.thumbnail} />

                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <p>
              | {users[1]?.name.first} {users[1]?.name.last}
            </p>
            <DropdownMenuContent sideOffset={10}>
              <DropdownMenuLabel>
                <div className="flex  gap-2  ">
                  <Avatar className="cursor-pointer ">
                    <AvatarImage src={users[1]?.picture.thumbnail} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold "> {users[1]?.login.username}</h4>
                    <p className="text-gray-400 font-lighter">
                      {users[1]?.name.first} {users[1]?.name.last}
                    </p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-3 " />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-3" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                <LogOut className="mr-3 " /> Logout{" "}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
}
