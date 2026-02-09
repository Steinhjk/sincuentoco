import NewsCard from './NewsCard';
import AnimateIn from './AnimateIn';
import { newsData } from '../data/mockData';
import './NewsFeed.css';

const NewsFeed = () => {
    return (
        <div className="news-feed">
            <div className="section-header">
                <h2>Informacion Objetiva</h2>
                <p>Analisis de sesgo mediatico en las noticias mas relevantes de Colombia.</p>
            </div>
            <div className="feed-container">
                {newsData.map(story => (
                    <AnimateIn key={story.id}>
                        <NewsCard story={story} />
                    </AnimateIn>
                ))}
            </div>
        </div>
    );
};

export default NewsFeed;
