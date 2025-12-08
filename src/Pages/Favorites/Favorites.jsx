import { useCart } from "../../context/CartContext";

export default function FavoritesPage() {
  // useCart() qaytgan qiymatni tekshiramiz va favorites uchun default bo'sh massiv beramiz
  const { favorites = [], removeFavorite } = useCart() || {};

  return (
    <div className="max-w-5xl mx-auto mt-32 px-5">
      <h1 className="text-3xl font-bold mb-6">Sevimlilar</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-600 text-lg">Sevimlilar bo‘sh</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {favorites.map(item => (
            <div key={item.id} className="p-5 bg-white shadow rounded-lg">
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-cover rounded-lg"
              />
              <h2 className="text-xl font-semibold mt-3">{item.title}</h2>

              <button
                onClick={() => removeFavorite(item.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                O‘chirish
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
