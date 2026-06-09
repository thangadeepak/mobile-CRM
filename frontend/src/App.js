import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Customers from "./components/Customers";
import AddCustomer from "./components/AddCustomer";
import EditCustomer from "./components/EditCustomer";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Login Page */}
          <Route
            path="/"
            element={
              <ProtectedRoute requireAuth={false}>
                <Login />
              </ProtectedRoute>
            }
          />

          {/* Register Page */}
          <Route
            path="/register"
            element={
              <ProtectedRoute requireAuth={false}>
                <Register />
              </ProtectedRoute>
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requireAuth={true}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Customer List */}
          <Route
            path="/customers"
            element={
              <ProtectedRoute requireAuth={true}>
                <Customers />
              </ProtectedRoute>
            }
          />

          {/* Add Customer */}
          <Route
            path="/add-customer"
            element={
              <ProtectedRoute requireAuth={true}>
                <AddCustomer />
              </ProtectedRoute>
            }
          />

          {/* Edit Customer */}
          <Route
            path="/edit-customer/:id"
            element={
              <ProtectedRoute requireAuth={true}>
                <EditCustomer />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;