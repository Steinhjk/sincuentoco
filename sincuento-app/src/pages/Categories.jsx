import React from 'react';
import { categories, newsData } from '../data/mockData';
import './Categories.css';

const Categories = () => {
    return (
        <div className="categories-page">
            <div className="page-header">
                <h1>📂 Categorías</h1>
                <p>Explora las noticias por sector.</p>
            </div>

            <div className="categories-grid">
                {categories.map(category => (
                    <div key={category.id} className="category-card">
                        <span className="category-icon">{category.icon}</span>
                        <h3>{category.name}</h3>
                        <span className="category-count">{category.count} noticias</span>
                    </div>
                ))}
            </div>

            <div className="category-preview">
                <h2>Últimas de Política</h2>
                <div className="preview-list">
                    {newsData
                        .filter(story => story.category === 'Política')
                        .slice(0, 3)
                        .map(story => (
                            <div key={story.id} className="preview-item">
                                <img src={story.image} alt={story.title} />
                                <div className="preview-content">
                                    <h4>{story.title}</h4>
                                    <span>{story.timestamp}</span>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;
