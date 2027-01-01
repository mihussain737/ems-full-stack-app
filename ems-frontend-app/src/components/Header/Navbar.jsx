import React from "react";
import { LogIn, UserPlus, UserPlus2 } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token");

  const publicNavItems = [
    { name: "Login", path: "/login", icon: LogIn },
    { name: "SignUp", path: "/signup", icon: UserPlus },
    { name: "Employee", path: "/employees", icon: UserPlus2 },
  ];

  const navItems = !token ? publicNavItems : [];

  return (
    <div className="bg-white border-b border-gray-300 shadow-sm">
      <div className="max-w-7xl mx-auto sm:px-6 md:px-8">
        <ul className="flex items-center h-12 justify-between">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-lg text-md font-medium transition ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                    }`
                  }
                >
                  <span>{item.name}</span>
                  <IconComponent className="w-4 h-4" />
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;