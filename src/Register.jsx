import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const API_URL = import.meta.env.VITE_API_BASE_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Processing..." });

    try {
      const response = await axios.post(`${API_URL}auth/register`, formData);

      if (response.status === 200 || response.status === 201) {
        setStatus({
          type: "success",
          message: "✅ Registration successful! You can now log in.",
        });
        setFormData({ fname: "", lname: "", email: "", password: "" });
      }
    } catch (error) {
      // Axios error handling
      if (error.response) {
        setStatus({
          type: "error",
          message: `❌ ${error.response.data.message || "Registration failed"}`,
        });
      } else if (error.request) {
        setStatus({
          type: "error",
          message: "❌ No response from server. Please try again later.",
        });
      } else {
        setStatus({
          type: "error",
          message: "❌ An unexpected error occurred.",
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white shadow-xl rounded-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Register</h2>

        <div className="space-y-4">
          <input
            type="text"
            name="fname"
            placeholder="First Name"
            value={formData.fname}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <input
            type="text"
            name="lname"
            placeholder="Last Name"
            value={formData.lname}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Sign Up
          </button>
        </div>

        {status.message && (
          <p
            className={`mt-4 text-center text-sm ${status.type === "error" ? "text-red-500" : "text-green-500"}`}
          >
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
};

export default Register;
