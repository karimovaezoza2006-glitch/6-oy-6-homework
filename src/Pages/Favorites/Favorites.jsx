import { useFavorites } from "../../context/FavoritesContext";
import { useCart } from "../../context/CartContext";
import { Trash2, ShoppingCart } from "lucide-react";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  if (favorites.length === 0)
    return <div className="container mx-auto py-10">You have no favorites yet.</div>;

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">Favorites</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map((item) => (
          <div key={item.id} className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h3 className="mt-3 font-semibold">{item.title}</h3>
            <p className="text-green-600 font-bold">${item.price}</p>
            <div className="flex justify-between mt-3">
              <button onClick={() => toggleFavorite(item)}>
                <Trash2 className="w-6 h-6 cursor-pointer text-red-500" />
              </button>
              <button onClick={() => addToCart(item)}>
                <ShoppingCart className="w-6 h-6 cursor-pointer text-gray-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
