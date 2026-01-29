import React, { useState } from "react";
import { createProduct } from "./service";
import { useAuth } from "./AuthContex";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  // State for form fields
  const [product, setProduct] = useState({
    name: "",
    price: "",
    sku: "",
    stock_quantity: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Convert numeric fields to number before sending
      const payload = {
        ...product,
        price: Number(product.price),
        stock_quantity: Number(product.stock_quantity),
      };

      // Call service function
      await createProduct(payload, token);

      alert("Product Added Successfully!");
      navigate("/"); // redirect after success
    } catch (error) {
      console.error("Submission Error:", error);
      alert(error.response?.data?.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="sku"
          placeholder="SKU (Unique)"
          value={product.sku}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          name="stock_quantity"
          type="number"
          placeholder="Stock Quantity"
          value={product.stock_quantity}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "4px", border: "1px solid #ccc" },
  button: {
    padding: "12px",
    background: "#28a745",
    color: "white",
    cursor: "pointer",
    border: "none",
    borderRadius: "4px",
  },
};

export default AddProduct;
