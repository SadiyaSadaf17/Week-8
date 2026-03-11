import React, { useState } from "react";
import { NavLink } from "react-router";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-300 px-6 py-3">
      <div className="flex justify-between items-center">
        
        {/* logo */}
        <img
          width="60"
          className="rounded-full"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmLq07xGM9gzjOb3uepZkg-RSL4AjQagHPVw&s"
          alt="logo"
        />

        {/* hamburger button */}
        <button
          className="text-3xl md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* desktop menu */}
        <ul className="hidden md:flex gap-10 text-xl">
          <li>
            <NavLink
              to=""
              className={({ isActive }) => (isActive ? "text-blue-500" : "")}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="products"
              className={({ isActive }) => (isActive ? "text-blue-500" : "")}
            >
              ProductsList
            </NavLink>
          </li>

          <li>
            <NavLink
              to="contact"
              className={({ isActive }) => (isActive ? "text-blue-500" : "")}
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
      </div>

      {/* mobile menu */}
      {open && (
        <ul className="flex flex-col gap-4 mt-4 text-xl md:hidden">
          <li>
            <NavLink to="">Home</NavLink>
          </li>

          <li>
            <NavLink to="products">ProductsList</NavLink>
          </li>

          <li>
            <NavLink to="contact">Contact Us</NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Header;