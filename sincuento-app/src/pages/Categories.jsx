import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, newsData } from '../data/mockData';
import NewsCard from '../components/NewsCard';
import AnimateIn from '../components/AnimateIn';
import './Categories.css';

const Categories = () => {
    const [active, setActive] = useState(null);

    const filtered = active
        ? newsData.filter(s => s.category === active)
        : [];

    return (
        <div className="categories-page">
            <div className="page-header">
                <h1>Categorias</h1>
                <p>Explora las noticias por sector.</p>
            </div>

            <div className="categories-grid">
                {categories.map(category => {
                    const count = newsData.filter(s => s.category === category.name).length;
                    return (
                        <button
                            key={category.id}
                            className={`category-card ${active === category.name ? 'active' : ''}`}
                            onClick={() => setActive(prev => prev === category.name ? null : category.name)}
                        >
                            <span className="category-icon">{category.icon}</span>
                            <h3>{category.name}</h3>
                            <span className="category-count">{count} {count === 1 ? 'noticia' : 'noticias'}</span>
                        </button>
                    );
                })}
            </div>

            {active && filtered.length > 0 && (
                <div className="category-results">
                    <div className="category-results-header">
                        <h2>{active}</h2>
                        <span className="category-results-count">{filtered.length} {filtered.length === 1 ? 'noticia' : 'noticias'}</span>
                    </div>
                    <div className="category-results-list">
                        {filtered.map(story => (
                            <AnimateIn key={story.id}>
                                <NewsCard story={story} />
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            )}

            {!active && (
                <div className="category-preview">
                    <h2>Ultimas de Politica</h2>
                    <div className="preview-list">
                        {newsData
                            .filter(story => story.category === 'Política')
                            .slice(0, 3)
                            .map(story => (
                                <Link to={`/noticia/${story.id}`} key={story.id} className="preview-item">
                                    <img src={story.image} alt={story.title} loading="lazy" width="120" height="80" />
                                    <div className="preview-content">
                                        <h4>{story.title}</h4>
                                        <span>{story.timestamp}</span>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Categories;
