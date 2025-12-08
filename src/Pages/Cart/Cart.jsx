import React from "react";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { cart = [], addToCart, decreaseCart, totalPrice = 0 } = useCart() || {};

  return (
    <div className="max-w-4xl mx-auto mt-32 px-5">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-lg text-gray-600">Korzinka bo‘sh</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 shadow rounded-lg mb-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 rounded-lg object-cover"
            />

            <div className="w-1/3">
              <h2 className="font-bold">{item.title}</h2>
              <p>{item.price} so‘m</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseCart(item.id)}
                className="px-3 py-1 bg-gray-200 rounded"
                aria-label={`Miqdorni kamaytirish: ${item.title}`}
              >
                -
              </button>

              <span className="text-lg font-bold">{item.qty}</span>

              <button
                onClick={() => addToCart(item)}
                className="px-3 py-1 bg-gray-200 rounded"
                aria-label={`Miqdorni oshirish: ${item.title}`}
              >
                +
              </button>
            </div>

            <div className="font-bold">
              {item.price * item.qty} so‘m
            </div>
          </div>
        ))
      )}

      {/* Umumiy summa */}
      {cart.length > 0 && (
        <div className="text-2xl font-bold mt-8">
          Umumiy summa: {totalPrice} so‘m
        </div>
      )}
    </div>
  );
}
