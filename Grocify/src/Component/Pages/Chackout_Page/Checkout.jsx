import Hero from '../../Hero/Hero';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const items = location.state?.items ?? JSON.parse(localStorage.getItem('cartItems') || '[]');
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = 0;
  const tax = 0;
  const total = subtotal + shipping + tax;
  const [showModal, setShowModal] = useState(false);
  const [modalAnim, setModalAnim] = useState(false);
  useEffect(() => { if (showModal) setTimeout(() => setModalAnim(true), 0); else setModalAnim(false); }, [showModal]);
  const placeOrder = () => {
    localStorage.removeItem('cartItems');
    setShowModal(true);
  };
  return (
    <>
      <Hero title="Checkout" breadcrumb="Checkout" />
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Checkout</h1>
            <p className="text-gray-600 text-lg">Complete your purchase</p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Billing Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-6">Billing Information</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                  <input type="text" placeholder="Last Name" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                </div>
                <input type="email" placeholder="Email Address" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                <input type="text" placeholder="Street Address" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="City" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                  <input type="text" placeholder="ZIP Code" className="border border-gray-300 rounded-lg px-4 py-2 w-full" />
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <hr className="my-4" />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-green-600">${total.toFixed(2)}</span>
                </div>
                <button onClick={placeOrder} disabled={items.length === 0} className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity duration-300 ${modalAnim ? 'opacity-100' : 'opacity-0'}`}>
          <div className={`bg-white rounded-xl shadow-2xl p-8 max-w-sm w-full text-center transform transition-all duration-300 ${modalAnim ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}>
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 animate-pulse">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-1 text-[#000b47]">Order Placed</h3>
            <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
            <button onClick={() => navigate('/shop')} className="w-full bg-[#ff5e14] text-white py-3 rounded-lg hover:bg-[#ff5e14cc] transition-colors">
              Back to Shop
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;