import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContex";
import Login from "./Login";
import Register from "./Register";
import ProductList from "./product_card";
import AddProduct from "./AddProduct";
import Delete_product from "./Delete_product";

const Navbar = () => {
  const { token, logoutUser } = useAuth();
  return (
    <nav
      style={{
        padding: "15px",
        background: "#333",
        color: "#fff",
        display: "flex",
        gap: "15px",
      }}
    >
      <Link to="/" style={{ color: "white" }}>
        Home
      </Link>

      {/* only whene user login  */}
      {token && (
        <>
          <Link to="/add-product" style={{ color: "white" }}>
            Add Product
          </Link>
          <Link to="/Delete-product" style={{ color: "white" }}>
            Delete Product
          </Link>
        </>
      )}

      <div style={{ marginLeft: "auto" }}>
        {token ? (
          <button onClick={logoutUser} style={{ cursor: "pointer" }}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{ color: "white", marginRight: "10px" }}>
              Login
            </Link>
            <Link to="/register" style={{ color: "white" }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  return token ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  const { token } = useAuth();

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Delete-product"
          element={
            <ProtectedRoute>
              <Delete_product />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
