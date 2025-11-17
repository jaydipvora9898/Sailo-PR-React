import Hero from "../../Hero/Hero";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import p1 from "../../../assets/img/p1.jpg";
import p2 from "../../../assets/img/p2.jpg";
import p3 from "../../../assets/img/p3.jpg";
import p4 from "../../../assets/img/p4.jpg";
import p5 from "../../../assets/img/p5.jpg";
import p6 from "../../../assets/img/p6.jpg";

const products = [
  { id: 1, title: "Makita miter saw", img: p1, oldPrice: 380, price: 340 },
  { id: 2, title: "Impact Drill Yato Brand", img: p2, oldPrice: 85, price: 65 },
  {
    id: 3,
    title: "Contractor Grade (MR100CG)",
    img: p3,
    oldPrice: 300,
    price: 285,
  },
  {
    id: 4,
    title: "LiIon Compact Drill Driver",
    img: p4,
    oldPrice: 178,
    price: 176,
  },
  {
    id: 5,
    title: "Cutter Grinder",
    img: p5,
    oldPrice: 130,
    price: 125,
  },
  {
    id: 6,
    title: "Cut off Saw 3000W (4HP)",
    img: p6,
    oldPrice: 600,
    price: 548,
  },
];

const Shop = () => {
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const totalPages = Math.ceil(products.length / pageSize);
  const paginatedProducts = products.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const navigate = useNavigate();
  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem("cartItems") || "[]");
    const idx = existing.findIndex((i) => i.id === product.id);
    if (idx !== -1) {
      existing[idx].quantity = (existing[idx].quantity || 1) + 1;
    } else {
      existing.push({
        id: product.id,
        title: product.title,
        price: product.price,
        img: product.img,
        quantity: 1,
      });
    }
    localStorage.setItem("cartItems", JSON.stringify(existing));
  };

  return (
    <>
      <Hero title="Shop" breadcrumb="Shop" />
      <div className="min-h-screen bg-white py-16">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#000b47] mb-2">Our Shop</h1>
            <p className="text-gray-600 text-lg">
              Discover our amazing products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white"
              >
                {/* image */}
                <div className="bg-gray-50 flex items-center justify-center">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* content */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#000] mb-3 text-center">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-4 mb-4 justify-center">
                    <span className="text-base text-gray-400 line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                    <span className="text-base text-gray-600">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-center">
                    <button onClick={() => addToCart(product)} className="inline-flex items-center justify-center gap-2 text-[#ff5e14] border border-[#ff5e14] px-4 py-2 rounded-full hover:bg-[#ff5e14] hover:text-white transition-colors duration-500">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.44c-.16.28-.25.61-.25.97A2 2 0 0 0 10 19h10v-2H10l1.1-2h6.45a2 2 0 0 0 1.8-1.11l3.24-6.49A1 1 0 0 0 21.7 5H6.21l-.94-2H1v2h3l3.6 7.59L7 4z"
                          fill="currentColor"
                        />
                      </svg>
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className={`w-10 h-10 grid place-items-center rounded-md border ${
                page === 1
                  ? "opacity-50 cursor-not-allowed bg-gray-50 text-gray-400 border-gray-200"
                  : "bg-gray-50 text-[#000b47] border-gray-200 hover:bg-[#ff5e141a]"
              }`}
              aria-label="Previous page"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={
                  n === page
                    ? "w-10 h-10 grid place-items-center rounded-md bg-[#ff5e14] text-white border border-[#ff5e14]"
                    : "w-10 h-10 grid place-items-center rounded-md bg-gray-50 text-[#000b47] border border-gray-200 hover:bg-[#ff5e141a]"
                }
                aria-label={`Go to page ${n}`}
              >
                {n}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className={`w-10 h-10 grid place-items-center rounded-md border ${
                page === totalPages
                  ? "opacity-50 cursor-not-allowed bg-gray-50 text-gray-400 border-gray-200"
                  : "bg-gray-50 text-[#000b47] border-gray-200 hover:bg-[#ff5e141a]"
              }`}
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;
