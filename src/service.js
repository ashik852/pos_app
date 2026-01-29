// src/api/productService.js
import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const getAllProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}products`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch products",
    );
  }
};
// Create new product
export const createProduct = async (productData, token) => {
  try {
    const response = await axios.post(
      `${API_URL}products/create`,
      productData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log("Product added:", response.data);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Server Error");
  }
};
// Delete product by ID

export const deleteProduct = async (id, token) => {
  const response = await axios.delete(`${API_URL}products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
