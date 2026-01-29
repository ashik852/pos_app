import React from "react";
// import "./ProductDetails.css";

const ProductDetails = ({ product }) => {
  if (!product) return null;

  return (
    <div className="product-details">
      <h2>{product.name}</h2>
      <p>
        <strong>ID:</strong> {product.id}
      </p>
      <p>
        <strong>SKU:</strong> {product.sku}
      </p>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
      <p>
        <strong>Stock:</strong> {product.stock_quantity}
      </p>
    </div>
  );
};

export default ProductDetails;
