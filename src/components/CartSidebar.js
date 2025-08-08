import React from "react";

/**
 * Slide-out cart sidebar with quantity controls
 */
export default function CartSidebar({ cart = [], updateQuantity, removeFromCart, isOpen, onClose }) {
  const total = cart.reduce((s, it) => s + it.price * it.quantity, 0);

  return (
    <aside className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-bold">Cart</h2>
        <button onClick={onClose} className="text-gray-600">Close</button>
      </div>

      <div className="p-4 overflow-y-auto" style={{ maxHeight: "calc(100% - 140px)" }}>
        {cart.length === 0 && <div className="text-gray-500">Cart is empty</div>}

        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-3 border-b py-2">
            <img src={item.image} alt={item.name} className="w-12 h-12" />
            <div className="flex-1">
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-gray-500">${item.price.toFixed(2)}</div>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                <div>{item.quantity}</div>
                <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 bg-gray-100 rounded">+</button>
              </div>
            </div>
            <div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-3 bg-blue-600 text-white py-2 rounded">Checkout</button>
      </div>
    </aside>
  );
}