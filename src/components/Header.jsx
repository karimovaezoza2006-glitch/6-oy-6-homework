import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LoginIcon from "@mui/icons-material/Login";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../img/logo.svg";
import { useCart } from "../context/CartContext";

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // useCart dan kelayotgan cart va favorites massivlari bo'sh massiv sifatida default bo'lishi kerak,
  // lekin xavfsizlik uchun optional chaining va default qiymat beramiz
  const { cart = [], favorites = [] } = useCart() || {};

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Plant Care", path: "/plant_care" },
    { name: "Blogs", path: "/blog" },
  ];

  return (
    <header className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link to="/">
            <img src={logo} alt="logo" className="w-32" />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10 text-gray-700 font-medium">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              <Link to={item.path}>{item.name}</Link>

              {location.pathname === item.path && (
                <span className="absolute left-0 right-0 -bottom-1 mx-auto w-8 h-[3px] bg-green-600 rounded-full"></span>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-6 text-gray-700">
          <motion.div whileHover={{ scale: 1.2 }} className="cursor-pointer">
            <SearchIcon />
          </motion.div>

          {/* Favorites */}
          <Link to="/favorites" className="relative cursor-pointer">
            <FavoriteBorderIcon className="text-red-500" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {favorites?.length || 0}
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative cursor-pointer">
            <ShoppingCartOutlinedIcon />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cart?.length || 0}
            </span>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow-md"
          >
            <LoginIcon />
            Login
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(true)}
          aria-label="Open Menu"
        >
          <MenuIcon style={{ fontSize: 32 }} />
        </button>
      </div>

      {/* Mobile menu modal or drawer could be added here */}
    </header>
  );
}
