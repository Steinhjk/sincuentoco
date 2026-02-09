import { Link } from 'react-router-dom';
import { trendingTopics } from '../data/mockData';
import { TrendingUp, PieChart, EyeOff } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-section">
                <h3><TrendingUp size={20} className="section-icon" /> Tendencias</h3>
                <ul className="trending-list">
                    {trendingTopics.map((topic, index) => (
                        <li key={topic.id}>
                            <Link to={`/buscar?q=${encodeURIComponent(topic.name)}`} className="trend-link">
                                <span className="trend-rank">#{index + 1}</span>
                                <span className="trend-name">{topic.name}</span>
                                <span className="trend-count">{topic.articles}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="sidebar-section">
                <h3><PieChart size={20} className="section-icon" /> Tu Dieta Informativa</h3>
                <div className="bias-summary">
                    <p className="bias-message">
                        Próximamente podrás analizar tu sesgo de lectura personal.
                    </p>
                </div>
            </div>

            <div className="sidebar-section">
                <h3><EyeOff size={20} className="section-icon" /> Puntos Ciegos</h3>
                <p className="blindspot-message">
                    Noticias que están siendo ignoradas por algunos sectores del espectro político.
                </p>
                <div className="blindspot-item">
                    <span className="blindspot-label left">Solo Izquierda</span>
                    <span className="blindspot-title">Crisis ambiental en el Chocó</span>
                </div>
                <div className="blindspot-item">
                    <span className="blindspot-label right">Solo Derecha</span>
                    <span className="blindspot-title">Inversión extranjera en caída</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
