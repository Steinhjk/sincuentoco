import { useState } from 'react';
import { Link } from 'react-router-dom';
import { trendingTopics } from '../data/mockData';
import './MobileSidebar.css';

const MobileSidebar = () => {
    const [expanded, setExpanded] = useState(null);

    const toggle = (section) => {
        setExpanded(prev => prev === section ? null : section);
    };

    return (
        <div className="mobile-sidebar">
            <div className="mobile-sidebar-inner">
                <button
                    className={`mobile-sidebar-toggle ${expanded === 'trends' ? 'active' : ''}`}
                    onClick={() => toggle('trends')}
                    aria-expanded={expanded === 'trends'}
                >
                    <span className="mobile-sidebar-toggle-label">Tendencias</span>
                    <span className="mobile-sidebar-toggle-icon">{expanded === 'trends' ? '\u2212' : '+'}</span>
                </button>
                {expanded === 'trends' && (
                    <div className="mobile-sidebar-content">
                        <ul className="mobile-trending-list">
                            {trendingTopics.map((topic, index) => (
                                <li key={topic.id}>
                                    <Link to={`/buscar?q=${encodeURIComponent(topic.name)}`} className="mobile-trend-link">
                                        <span className="mobile-trend-rank">#{index + 1}</span>
                                        <span className="mobile-trend-name">{topic.name}</span>
                                        <span className="mobile-trend-count">{topic.articles}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <button
                    className={`mobile-sidebar-toggle ${expanded === 'blindspots' ? 'active' : ''}`}
                    onClick={() => toggle('blindspots')}
                    aria-expanded={expanded === 'blindspots'}
                >
                    <span className="mobile-sidebar-toggle-label">Puntos Ciegos</span>
                    <span className="mobile-sidebar-toggle-icon">{expanded === 'blindspots' ? '\u2212' : '+'}</span>
                </button>
                {expanded === 'blindspots' && (
                    <div className="mobile-sidebar-content">
                        <p className="mobile-blindspot-desc">
                            Noticias ignoradas por algunos sectores del espectro politico.
                        </p>
                        <div className="mobile-blindspot-item">
                            <span className="mobile-blindspot-label left">Solo Izquierda</span>
                            <span className="mobile-blindspot-title">Crisis ambiental en el Choco</span>
                        </div>
                        <div className="mobile-blindspot-item">
                            <span className="mobile-blindspot-label right">Solo Derecha</span>
                            <span className="mobile-blindspot-title">Inversion extranjera en caida</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MobileSidebar;
