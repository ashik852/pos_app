import React, { useState } from "react";
import { deleteProduct } from "./service";
import { useAuth } from "./AuthContex";

const DeleteProduct = () => {
  const [productId, setProductId] = useState("");
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!productId) return alert("Please enter a Product ID");

    if (
      !window.confirm(
        `Are you sure you want to delete product ID: ${productId}?`,
      )
    )
      return;

    setLoading(true);
    try {
      await deleteProduct(productId, token);
      alert("Product Deleted Successfully!");
      setProductId("");
    } catch (error) {
      console.error("Delete Error:", error);
      alert(
        error.response?.data?.message ||
          "Failed to delete product. Check if ID exists.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid red",
        borderRadius: "8px",
      }}
    >
      <h3>Delete Product by ID</h3>
      <form onSubmit={handleDelete} style={{ display: "flex", gap: "10px" }}>
        <input
          type="number"
          placeholder="Enter Product ID (e.g. 6)"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          style={{ padding: "10px", flex: 1 }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "red",
            color: "white",
            padding: "10px 20px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {loading ? "Deleting..." : "Delete Product"}
        </button>
      </form>
    </div>
  );
};

export default DeleteProduct;
