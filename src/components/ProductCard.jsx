import React from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function ProductCard({ item, onLike, liked, onAdd, added }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="mt-4 font-semibold">{item.title}</h2>
      <p className="mt-2 font-bold">{item.price} so‘m</p>

      <div className="flex gap-4 mt-4">
        <button
          onClick={onLike}
          className="text-red-500"
          aria-label="Sevimlilarga qo'shish"
        >
          {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </button>

        <button
          onClick={onAdd}
          disabled={added}
          className={`px-4 py-2 rounded ${
            added ? "bg-green-400 cursor-not-allowed" : "bg-green-600"
          } text-white`}
        >
          {added ? "Qo‘shilgan" : "Korzinkaga qo‘shish"}
        </button>
      </div>
    </div>
  );
}
