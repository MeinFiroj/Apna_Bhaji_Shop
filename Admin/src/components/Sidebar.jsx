import React from "react";
import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-full md:w-fit py-1 px-2 md:p-5 sticky top-3">
      <ul className="flex items-start justify-between text-sm sm:text-[16px] flex-wrap px-4 sm:px-8 py-2 w-full max-w-md mx-auto bg-(--accent-clr) rounded-full shadow-2xl border border-(--secondary-clr) md:flex-col md:max-w-fit md:rounded md:items-start md:p-5 md:ml-0 md:gap-y-3">
        <NavLink className={({isActive})=> isActive? "text-(--primary-clr) font-medium" : "hover:text-(--primary-clr)"} to='/dashboard'>Dashboard</NavLink>
        <NavLink className={({isActive})=> isActive? "text-(--primary-clr) font-medium" : "hover:text-(--primary-clr)"} to='/orders'>Orders</NavLink>
        <NavLink className={({isActive})=> isActive? "text-(--primary-clr) font-medium" : "hover:text-(--primary-clr)"} to='/products'>Products</NavLink>
        <NavLink className={({isActive})=> isActive? "text-(--primary-clr) font-medium" : "hover:text-(--primary-clr)"} to='/settings'>Settings</NavLink>
        {/* <Link to='/logout'>Logout</Link> */}
      </ul>
    </div>
  );
};

export default Sidebar;
