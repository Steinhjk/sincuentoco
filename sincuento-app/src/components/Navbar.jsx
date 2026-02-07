import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to="/">Sincuento<span>.co</span></Link>
                </div>
                <div className="navbar-search">
                    <input type="text" placeholder="Buscar noticias..." />
                </div>
                <div className="navbar-links">
                    <ul>
                        <li><Link to="/tendencias">Tendencias</Link></li>
                        <li><Link to="/categorias">Categorías</Link></li>
                        <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
