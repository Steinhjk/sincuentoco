import { Link } from 'react-router-dom';
import { trendingTopics, newsData } from '../data/mockData';
import NewsCard from '../components/NewsCard';
import AnimateIn from '../components/AnimateIn';
import './Trending.css';

const Trending = () => {
    const topNews = newsData.slice(0, 10);

    return (
        <div className="trending-page">
            <div className="page-header">
                <h1>Tendencias</h1>
                <p>Los temas mas discutidos en Colombia en las ultimas 24 horas.</p>
            </div>

            <div className="trending-topics">
                {trendingTopics.map((topic, index) => (
                    <AnimateIn key={topic.id} delay={Math.min(index + 1, 3)}>
                        <Link to={`/buscar?q=${encodeURIComponent(topic.name)}`} className="topic-card">
                            <span className="topic-rank">#{index + 1}</span>
                            <div className="topic-info">
                                <h3>{topic.name}</h3>
                                <span className="topic-articles">{topic.articles} articulos</span>
                            </div>
                        </Link>
                    </AnimateIn>
                ))}
            </div>

            <div className="trending-news">
                <h2>Noticias Destacadas</h2>
                {topNews.map(story => (
                    <AnimateIn key={story.id}>
                        <NewsCard story={story} />
                    </AnimateIn>
                ))}
            </div>
        </div>
    );
};

export default Trending;
