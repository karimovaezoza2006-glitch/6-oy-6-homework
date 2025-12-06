import {
  Facebook,
  Instagram,
  Twitter,
  LinkedIn,
  YouTube,
} from "@mui/icons-material";

import paypal from "../img/paypal.png";

export default function Footer() {
  return (
    <footer className="w-full bg-white mt-20 border-t pt-10">
      <div className="container1 mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* MY ACCOUNT */}
        <div>
          <h3 className="font-semibold text-lg mb-3">My Account</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer hover:text-green-600">My Account</li>
            <li className="cursor-pointer hover:text-green-600">Our stores</li>
            <li className="cursor-pointer hover:text-green-600">Contact us</li>
            <li className="cursor-pointer hover:text-green-600">Career</li>
            <li className="cursor-pointer hover:text-green-600">Specials</li>
          </ul>
        </div>

        {/* HELP & GUIDE */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Help & Guide</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer hover:text-green-600">Help Center</li>
            <li className="cursor-pointer hover:text-green-600">How to Buy</li>
            <li className="cursor-pointer hover:text-green-600">Shipping & Delivery</li>
            <li className="cursor-pointer hover:text-green-600">Product Policy</li>
            <li className="cursor-pointer hover:text-green-600">How to Return</li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Categories</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="cursor-pointer hover:text-green-600">House Plants</li>
            <li className="cursor-pointer hover:text-green-600">Potter Plants</li>
            <li className="cursor-pointer hover:text-green-600">Seeds</li>
            <li className="cursor-pointer hover:text-green-600">Small Plants</li>
            <li className="cursor-pointer hover:text-green-600">Accessories</li>
          </ul>
        </div>

        {/* SOCIAL + PAYMENT */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Social Media</h3>

          {/* Social icons */}
          <div className="flex gap-3 mb-6">
            <Facebook className="text-green-600 border border-green-600 rounded p-1 cursor-pointer hover:bg-green-600 hover:text-white transition" />
            <Instagram className="text-green-600 border border-green-600 rounded p-1 cursor-pointer hover:bg-green-600 hover:text-white transition" />
            <Twitter className="text-green-600 border border-green-600 rounded p-1 cursor-pointer hover:bg-green-600 hover:text-white transition" />
            <LinkedIn className="text-green-600 border border-green-600 rounded p-1 cursor-pointer hover:bg-green-600 hover:text-white transition" />
            <YouTube className="text-green-600 border border-green-600 rounded p-1 cursor-pointer hover:bg-green-600 hover:text-white transition" />
          </div>

          <h3 className="font-semibold text-lg mb-3">We accept</h3>

          {/* Payment icons */}
          <div className="flex items-center gap-4">
            <img src={paypal}/>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-600 py-6 border-t mt-10">
        © 2021 GreenShop. All Rights Reserved.
      </p>
    </footer>
  );
}
