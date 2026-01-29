// export default ProductList;
import React, { useState, useEffect } from "react";
import { getAllProducts } from "./service.js";

import ProductDetails from "./productDetails";
import "./Product_card.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="product-container">
      <h1>Available Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card-wrapper">
            <div className="inline-details">
              <ProductDetails product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
