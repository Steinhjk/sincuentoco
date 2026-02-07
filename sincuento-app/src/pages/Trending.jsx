import React from 'react';
import { trendingTopics, newsData } from '../data/mockData';
import NewsCard from '../components/NewsCard';
import './Trending.css';

const Trending = () => {
    // Get top 5 news stories by recency
    const topNews = newsData.slice(0, 10);

    return (
        <div className="trending-page">
            <div className="page-header">
                <h1>🔥 Tendencias</h1>
                <p>Los temas más discutidos en Colombia en las últimas 24 horas.</p>
            </div>

            <div className="trending-topics">
                {trendingTopics.map((topic, index) => (
                    <div key={topic.id} className="topic-card">
                        <span className="topic-rank">#{index + 1}</span>
                        <div className="topic-info">
                            <h3>{topic.name}</h3>
                            <span className="topic-articles">{topic.articles} artículos</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="trending-news">
                <h2>Noticias Destacadas</h2>
                {topNews.map(story => (
                    <NewsCard key={story.id} story={story} />
                ))}
            </div>
        </div>
    );
};

export default Trending;
