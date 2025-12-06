import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Asosiy from "./Pages/Home/Asosiy";
import Shop from "./Pages/Shop/Shop";
import Plant_care from "./Pages/Plant_care/Plant";
import Blog from "./Pages/Blog/Blog";
import Cart from "./Pages/Cart/Cart";
import Favorites from "./Pages/Favorites/Favorites";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Asosiy />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/plant_care" element={<Plant_care />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </Layout>
      </CartProvider>
    </FavoritesProvider>
  );
}
