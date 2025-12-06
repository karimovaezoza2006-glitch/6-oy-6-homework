import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";

export default function ProductCard({ item }) {
  const { addToCart } = useCart();
  const { toggleFavorite, favorites } = useFavorites();
  const isFavorite = favorites.some((i) => i.id === item.id);

  return (
    <div className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-48 object-cover rounded-lg"
      />
      <h3 className="mt-3 font-semibold">{item.title}</h3>
      <p className="text-green-600 font-bold">${item.price}</p>

      <div className="flex justify-between mt-3">
        <button onClick={() => toggleFavorite(item)}>
          <Heart
            className={`w-6 h-6 cursor-pointer ${
              isFavorite ? "text-red-500 fill-red-500" : "text-gray-400"
            }`}
          />
        </button>

        <button onClick={() => addToCart(item)}>
          <ShoppingCart className="w-6 h-6 cursor-pointer text-gray-400" />
        </button>
      </div>
    </div>
  );
}
