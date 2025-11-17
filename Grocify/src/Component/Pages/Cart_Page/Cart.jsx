import Hero from '../../Hero/Hero';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cartItems") || "[]");
    setCartItems(items);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const navigate = useNavigate();
  const handleCheckout = () => {
    navigate('/checkout', { state: { items: cartItems, total } });
  };

  return (
    <>
      <Hero title="Cart" breadcrumb="Cart" />
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Shopping Cart</h1>
            <p className="text-gray-600 text-lg">Review your items</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-6 border-b border-gray-200">
                  <div className="flex items-center">
                    <div className="w-16 h-16 rounded-lg mr-4 overflow-hidden bg-gray-100 flex items-center justify-center">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-gray-600">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="mx-4 font-semibold">Qty: {item.quantity}</span>
                    <span className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
              
              <div className="p-6 bg-gray-50">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">${total.toFixed(2)}</span>
                </div>
                <button onClick={handleCheckout} disabled={cartItems.length === 0} className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;