import React from 'react';
import './NewsCard.css';

const NewsCard = ({ story }) => {
    const getBiasPosition = (bias) => {
        // bias is -1 to 1. Map to 0% to 100%
        return ((bias + 1) / 2) * 100;
    };

    const getFactualityColor = (factuality) => {
        if (factuality >= 0.85) return '#2ecc71';
        if (factuality >= 0.7) return '#f39c12';
        return '#e74c3c';
    };

    return (
        <div className="news-card">
            <div className="news-card-image">
                <img src={story.image} alt={story.title} />
                <span className="news-card-category-badge">{story.category}</span>
            </div>
            <div className="news-card-content">
                <div className="news-card-header">
                    <span className="news-card-time">{story.timestamp}</span>
                    {story.factuality && (
                        <span
                            className="news-card-factuality"
                            style={{ backgroundColor: getFactualityColor(story.factuality) }}
                        >
                            {Math.round(story.factuality * 100)}% Factual
                        </span>
                    )}
                </div>
                <h2 className="news-card-title">{story.title}</h2>
                <p className="news-card-summary">{story.summary}</p>

                <div className="news-card-bias-section">
                    <div className="bias-label">
                        <span>Izquierda</span>
                        <span>Objetiva</span>
                        <span>Derecha</span>
                    </div>
                    <div className="bias-track">
                        <div
                            className="bias-indicator"
                            style={{ left: `${getBiasPosition(story.bias)}%` }}
                        ></div>
                    </div>
                </div>

                <div className="news-card-sources">
                    <span className="sources-label">Fuentes:</span>
                    {story.sources.map((source, index) => (
                        <span key={index} className="source-tag">
                            {source.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
