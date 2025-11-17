import React, { useState, useEffect, useRef } from 'react';
const InfiniteScrollProducts = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true); // To check if there are more products to load
  const loaderRef = useRef(null); // Ref for the element at the bottom of the list
  // Function to fetch products
  const fetchProducts = async (currentPage) => {
    setLoading(true);
    try {
      // Simulate API call
      const response = await new Promise(resolve => setTimeout(() => {
        const newProducts = Array.from({ length: 10 }, (_, i) => ({
          id: (currentPage - 1) * 10 + i,
          name: `Product ${(currentPage - 1) * 10 + i + 1}`,
          price: (Math.random() * 100).toFixed(2),
        }));
        resolve({ data: newProducts, hasMore: currentPage < 5 }); // Example: Stop after 5 pages
      }, 300));
      setProducts(prevProducts => [...prevProducts, ...response.data]);
      setHasMore(response.hasMore);
      setPage(currentPage + 1);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts(page); // Initial load
  }, []);
  // Intersection Observer to detect when the loader element is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          fetchProducts(page);
        }
      },
      { threshold: 1.0 } // Trigger when 100% of the loader is visible
    );
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [loading, hasMore, page]); // Re-run when these dependencies change
  return (
    <div>
      <h1>Product List</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      </div>
      {loading && <p>Loading more products...</p>}
      {!hasMore && <p>No more products to load.</p>}
      <div ref={loaderRef} style={{ height: '20px' }}></div> {/* Invisible loader element */}
    </div>
  );
};
export default InfiniteScrollProducts;