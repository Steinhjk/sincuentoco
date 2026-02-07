import React from 'react';
import NewsCard from './NewsCard';
import { newsData } from '../data/mockData';
import './NewsFeed.css';

const NewsFeed = () => {
    return (
        <div className="news-feed">
            <div className="section-header">
                <h2>Información Objetiva</h2>
                <p>Análisis de sesgo mediático en las noticias más relevantes de Colombia.</p>
            </div>
            <div className="feed-container">
                {newsData.map(story => (
                    <NewsCard key={story.id} story={story} />
                ))}
            </div>
        </div>
    );
};

export default NewsFeed;
