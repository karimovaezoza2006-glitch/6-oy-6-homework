import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LoginIcon from "@mui/icons-material/Login";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../img/logo.svg";

export default function Header() {
  const location = useLocation(); // hozirgi route
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Plant Care", path: "/plant_care" },
    { name: "Blogs", path: "/blog" },
  ];

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 text-gray-700">
          {navItems.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="cursor-pointer relative"
            >
              <Link to={item.path}>
                {item.name}
                {location.pathname === item.path && (
                  <span className="absolute left-0 right-0 -bottom-1 mx-auto w-8 h-[3px] bg-green-600 rounded-full"></span>
                )}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6 text-gray-700">
          <motion.div whileHover={{ scale: 1.2 }}>
            <SearchIcon className="cursor-pointer" />
          </motion.div>

          <motion.div whileHover={{ scale: 1.2 }} className="relative cursor-pointer">
            <ShoppingCartOutlinedIcon />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">0</span>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow-md"
          >
            <LoginIcon />
            Login
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-700" onClick={() => setOpen(true)}>
          <MenuIcon style={{ fontSize: 32 }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 md:hidden z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute top-0 right-0 w-64 h-full bg-white shadow-lg p-5 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button className="self-end" onClick={() => setOpen(false)}>
              <CloseIcon style={{ fontSize: 32 }} />
            </button>

            {/* Mobile Nav */}
            <nav className="flex flex-col gap-6 text-gray-700 text-lg">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="relative"
                >
                  {item.name}
                  {location.pathname === item.path && (
                    <span className="absolute left-0 right-0 bottom-0 w-10 h-[3px] bg-green-600 rounded-full"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Mobile Icons */}
            <div className="mt-6 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <SearchIcon /> Search
              </div>
              <div className="flex items-center gap-3">
                <ShoppingCartOutlinedIcon /> Cart (0)
              </div>
              <button className="flex items-center gap-3 bg-green-600 text-white px-4 py-2 rounded-lg shadow-md w-fit">
                <LoginIcon /> Login
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
