import { Link } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { BsArchive } from "react-icons/bs";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { CiSettings } from "react-icons/ci";
import SideBarContent from "./SideBarContent";
console.log("hello i sidebar");

const sideBarItems = [
  {
    id: 1,
    icon: <MdDashboard size={20} />,
    label: "Dashboard",
    path: "/dashboard",
  },
  {
    id: 2,
    icon: <BsArchive size={20} />,
    label: "Projects",
    path: "/projects",
  },
  {
    id: 3,
    icon: <BsArchive size={20} />,
    label: "Projects",
    path: "/projects",
  },
  {
    id: 4,
    icon: <BsArchive size={20} />,
    label: "Projects",
    path: "/projects",
  },
];
export default function SideBar({ setIsOpen, isOpen }) {
  console.log({ isOpen });

  return (
    <div
      className={`flex-col  h-full border-r-2   border-gray-300 flex  fixed top-0 left-0 
      ${isOpen ? "w-60" : "w-16"}
    md:${isOpen ? "w-10" : "w-16"}
    lg:${isOpen ? "w-5" : "w-16"}`}
    >
      {/* logo */}
      <div className="  pb-4  m-4  flex flex-row justify-between  ">
        {isOpen && (
          <h3 className=" font-extrabold text-xl font-mono text-blue-950 ">
            TaskFlow
          </h3>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          className=" has-hover:bg-blue-50  p-2 rounded-full dark:hover:bg-cyan-950 "
        >
          {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      </div>
      {/* sidebar Content */}
      {sideBarItems &&
        sideBarItems.map((item) => (
          <SideBarContent item={item} open={isOpen} />
        ))}
      {/* setting */}
      <div
        className={` m-4  pt-4 gap-3 border-t-2 border-gray-300  mt-auto flex flex-col justify-center ${
          !isOpen ? "items-center" : ""
        } `}
      >
        <h4>
          <Link className=" cursor-pointer  flex space-x-2 ">
            <CiSettings size={25} />
            {isOpen && <h1>Setting</h1>}
          </Link>
        </h4>
        <h4>
          <Link className="cursor-pointer  flex   space-x-2 ">
            <IoIosHelpCircleOutline size={25} />
            {isOpen && <h1>Get Help</h1>}
          </Link>
        </h4>
      </div>
    </div>
  );
}
