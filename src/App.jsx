import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Login from "./pages/Login";
import "./index.css";

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h2>⚔️ Clash of Clans Portal</h2>
          <nav className="navbar">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/login" className="nav-link">Login</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>© 2025 Clash of Clans Portal | Made by Jonathan Sihombing</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
