import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Trending from './pages/Trending';
import Categories from './pages/Categories';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tendencias" element={<Trending />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/sobre-nosotros" element={<About />} />
          </Routes>
        </main>
        <footer>
          <div className="footer-container">
            <a href="/" className="footer-logo">Sincuento<span>.co</span></a>
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} Sincuento.co - Información Objetiva para Colombia.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
