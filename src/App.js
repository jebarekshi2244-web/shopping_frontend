import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AdminPage from "./AdminPage";
import Ordertracking from "./Ordertracking";
import UserPage from "./UserPage";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="navbar-brand">MiniShop</Link>
        <div className="nav-links">
          <Link to="/">User</Link>
          <Link to="/track">Track Order</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/track" element={<Ordertracking />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;