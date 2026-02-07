import React from 'react';
import NewsFeed from '../components/NewsFeed';
import Sidebar from '../components/Sidebar';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-content">
                    <h1>Ve todas las perspectivas. <span>Decide tú mismo.</span></h1>
                    <p>
                        Sincuento.co reúne noticias de múltiples fuentes colombianas para mostrarte
                        cómo se cubre cada historia desde diferentes ángulos políticos.
                        Transparencia mediática al alcance de todos.
                    </p>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">20+</span>
                            <span className="stat-label">Fuentes analizadas</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Transparencia</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">0</span>
                            <span className="stat-label">Publicidad oculta</span>
                        </div>
                    </div>
                </div>
            </section>
            <div className="home-content">
                <NewsFeed />
                <Sidebar />
            </div>
        </div>
    );
};

export default Home;
