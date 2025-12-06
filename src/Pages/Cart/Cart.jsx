import { useCart } from "../../context/CartContext";
import { Trash2 } from "lucide-react";

export default function Cart() {
  const { cartItems, addToCart, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 16;
  const total = subtotal + shipping;

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="flex items-center gap-3 py-3">
                      <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                      {item.title}
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button onClick={() => addToCart(item)} className="px-2 bg-green-600 text-white rounded">+</button>
                        {item.quantity}
                        <button
                          onClick={() =>
                            item.quantity > 1
                              ? addToCart({ ...item, quantity: -1 })
                              : removeFromCart(item.id)
                          }
                          className="px-2 bg-red-600 text-white rounded"
                        >
                          -
                        </button>
                      </div>
                    </td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button onClick={() => removeFromCart(item.id)}>
                        <Trash2 className="w-5 h-5 text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col-span-4 bg-gray-100 p-4 rounded">
            <h3 className="font-semibold mb-4">Cart Totals</h3>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Shipping: ${shipping}</p>
            <p className="font-bold mt-2">Total: ${total.toFixed(2)}</p>
            <button className="mt-4 w-full bg-green-600 text-white py-2 rounded">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
