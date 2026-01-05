import { Handbag, Menu, Search, UserRound, X } from "lucide-react";
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const [Open, setOpen] = useState(false);
  const { pathname } = useLocation();


  // Replace firebase user tracking with placeholder (or remove completely)


  const activeLink = "text-zinc-950 font-semibold";
  const normalLink = "hover:text-zinc-950 text-zinc-600";

  const rentActive =
    pathname.includes("bike") ||
    pathname.includes("bikes") ||
    pathname === "/search" ||
    pathname.includes("checkout") ||
    pathname.includes("Trackorder");


  return (
    <nav className="px-5 pt-4 lg:px-8 lg:py-6 flex justify-between items-center font-[Poppins] max-w-[1500px] mx-auto">
      <Link to="/">
        <div className="Logo">
          <h2 className="text-zinc-950 text-2xl font-medium leading-8">
            Bike <span className="text-zinc-800"> Rental</span>
          </h2>
        </div>
      </Link>

      {/* Desktop Links */}
      <div className="Links hidden lg:flex items-center gap-6 font-medium text-base leading-6">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeLink : normalLink)}
        >
          Home
        </NavLink>

        <NavLink to="/search" className={rentActive ? activeLink : normalLink}>
          Rent A Bikes
        </NavLink>

        <NavLink
          to="/review"
          className={({ isActive }) => (isActive ? activeLink : normalLink)}
        >
          Reviews
        </NavLink>

        <NavLink className={normalLink}>FAQs</NavLink>
        <NavLink className={normalLink}>Contact</NavLink>
      </div>

      {/* Icons */}
      <div className="Icons flex items-center gap-5">
        <Link to="/search?focus=true">
          <h2 className="relative group cursor-pointer">
            <Search />
            <span className="opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 absolute left-1/2 -translate-x-1/2 top-8 whitespace-nowrap z-40">
              Search
            </span>
          </h2>
        </Link>

        {/* User Icon */}
        <h2 className="relative group cursor-pointer">
          <UserRound />
          <span className="opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 absolute left-1/2 -translate-x-1/2 top-8 whitespace-nowrap z-40">
            Profile
          </span>
        </h2>

        <h2
          className="relative group cursor-pointer lg:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu />
          <span className="opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs rounded py-1 px-2 absolute left-1/2 -translate-x-1/2 top-8 whitespace-nowrap z-40">
            Menu
          </span>
        </h2>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white/70 backdrop-blur-sm transition-opacity duration-300 z-50 ${
          Open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="Links flex flex-col items-start px-5 pt-10 gap-6 font-medium text-base text-zinc-600 leading-6">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={rentActive ? activeLink : normalLink}
            onClick={() => setOpen(false)}
          >
            Rent A Bikes
          </NavLink>

          <NavLink
            to="/review"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
            onClick={() => setOpen(false)}
          >
            Reviews
          </NavLink>

          <NavLink className={normalLink} onClick={() => setOpen(false)}>
            FAQs
          </NavLink>

          <NavLink className={normalLink} onClick={() => setOpen(false)}>
            Contact
          </NavLink>
        </div>

        <h2
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 cursor-pointer"
        >
          <X size={32} />
        </h2>
      </div>
    </nav>
  );
};

export default Navbar;
