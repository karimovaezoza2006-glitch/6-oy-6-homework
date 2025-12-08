import { createContext, useState, useContext } from "react";


const FavoritesContext = createContext();
export const useFavorites = () => useContext(FavoritesContext);


export const FavoritesProvider = ({ children }) => {
const [favorites, setFavorites] = useState([]);


const toggleFavorite = (product) => {
setFavorites((prev) => {
const exists = prev.find((item) => item.id === product.id);
if (exists) return prev.filter((item) => item.id !== product.id);
return [...prev, product];
});
};


return (
<FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
{children}
</FavoritesContext.Provider>
);
};