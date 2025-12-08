import { useEffect, useState } from "react";
import { API } from "../../api/axios";
import ProductCard from "../../components/ProductCard";
import SkeletonCard from "../../components/SkeletonCard";
import { useCart } from "../../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToFavorites, addToCart, favorites, cart } = useCart();

  useEffect(() => {
    API.get("/products2")
      .then(res => setProducts(res.data))
      .catch(err => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container1 mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">Yangi Mahsulotlar</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading
          ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
          : products.map(item => (
              <ProductCard
                key={item.id}
                item={item}
                onLike={() => addToFavorites(item)}
                liked={favorites.some(f => f.id === item.id)}
                onAdd={() => addToCart(item)}
                added={cart.some(c => c.id === item.id)}
              />
            ))}
      </div>
    </div>
  );
}
