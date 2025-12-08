import { useEffect, useState } from "react";
import { API } from "../../api/axios";
import ProductCard from "../../components/ProductCard";
import SkeletonCard from "../../components/SkeletonCard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/products2")   // TO‘G‘RI YO‘L
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("API error:", err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) =>
    p.title?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container mx-auto py-10">
      <input
        type="text"
        placeholder="Mahsulot qidirish..."
        className="w-full p-3 border rounded-lg mb-6"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading
          ? [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
          : filtered.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
      </div>
    </div>
  );
}
