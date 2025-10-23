import React from 'react'
import { Link } from 'react-router-dom';

export default function SideBarContent({item,open}) {

  return (
    <div className=" m-4 flex-col p-2 active:bg-gray-100   hover:bg-gray-100  ">
      <Link
        to={item.path}
        className="cursor-pointer flex   items-center space-x-3"
      >
        <div> {item.icon}</div>
        {open && <h3 to="/dashboard"> {item.label}</h3>}
      </Link>
    </div>
  );
}
