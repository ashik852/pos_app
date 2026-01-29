import React from "react";

const ProductItem = ({ product, onSelect }) => {
  return (
    <div className="product-card" onClick={() => onSelect(product)}>
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <p className="sku">SKU: {product.sku}</p>
      <p className="stock">Stock: {product.stock_quantity}</p>
    </div>
  );
};

export default ProductItem;
