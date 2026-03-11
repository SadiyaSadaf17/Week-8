import { NavLink } from "react-router";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-lime-200 px-6 py-4">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        <img
          className="rounded-full"
          width="60"
          src="https://cdn.pixabay.com/photo/2016/04/15/18/05/computer-1331579_1280.png"
          alt="logo"
        />

        {/* Hamburger Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-xl">
          <li>
            <NavLink
              to=""
              className={({ isActive }) =>
                isActive
                  ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                  : ""
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/add-user"
              className={({ isActive }) =>
                isActive
                  ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                  : ""
              }
            >
              AddUser
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/users-list"
              className={({ isActive }) =>
                isActive
                  ? "bg-lime-500 text-lime-50 rounded-xl p-2 shadow"
                  : ""
              }
            >
              UsersList
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="flex flex-col gap-4 mt-4 text-xl md:hidden">
          <li>
            <NavLink to="">Home</NavLink>
          </li>

          <li>
            <NavLink to="/add-user">AddUser</NavLink>
          </li>

          <li>
            <NavLink to="/users-list">UsersList</NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Header;