import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  const rawApiUrl = import.meta.env.VITE_API_BASE_URL || "";
  const API_URL = rawApiUrl.endsWith("/") ? rawApiUrl : `${rawApiUrl}/`;

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Logging in..." });

    try {
      const url = `${API_URL}auth/login`;
      console.log("Request URL:", url);
      console.log("Payload:", loginData);

      const response = await axios.post(url, loginData);

      console.log("Response status:", response.status);
      console.log("Response data:", response.data);

      if (response.status >= 200 && response.status < 300) {
        const token = response?.data?.access_token ?? response?.data?.token;
        const user = response?.data?.user ?? null;

        if (!token) {
          setStatus({
            type: "error",
            message: "did not receive authentication token from server.",
          });
          return;
        }

        // LocalStorage এ সংরক্ষণ
        localStorage.setItem("userToken", token);
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        }

        setStatus({
          type: "success",
          message: "✅ লগইন সফল হয়েছে!",
        });

        setTimeout(() => {
          navigate("/dashboard");
        }, 800);
      } else {
        setStatus({
          type: "error",
          message: `❌ Unexpected response status: ${response.status}`,
        });
      }
    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        const msg =
          error.response.data?.message ||
          error.response.data?.error ||
          `Server responded with ${error.response.status}`;
        setStatus({ type: "error", message: `❌ ${msg}` });
      } else if (error.request) {
        setStatus({
          type: "error",
          message:
            "❌ No response from server. Please check your network connection",
        });
      } else {
        setStatus({ type: "error", message: `❌ Error: ${error.message}` });
      }
    }
  };

  const isLoading = status.type === "loading";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="p-8 bg-white shadow-xl rounded-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Login
        </h2>

        <div className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={loginData.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-indigo-500"
            required
            disabled={isLoading}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-indigo-500"
            required
            disabled={isLoading}
          />

          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-semibold transition ${
              isLoading
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </div>

        {status.message && (
          <p
            className={`mt-4 text-center text-sm ${
              status.type === "error" ? "text-red-500" : "text-green-500"
            }`}
          >
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;
