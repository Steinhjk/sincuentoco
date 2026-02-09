import { useParams, Link } from 'react-router-dom';
import { newsData } from '../data/mockData';
import NewsCard from '../components/NewsCard';
import './NewsDetail.css';

const NewsDetail = () => {
    const { id } = useParams();
    const story = newsData.find(s => s.id === Number(id));

    if (!story) {
        return (
            <div className="news-detail-page">
                <div className="detail-not-found">
                    <h1>Noticia no encontrada</h1>
                    <p>La noticia que buscas no existe o fue removida.</p>
                    <Link to="/" className="back-link">Volver al inicio</Link>
                </div>
            </div>
        );
    }

    const getBiasLabel = (bias) => {
        if (bias <= -0.3) return 'Inclinación izquierda';
        if (bias < -0.1) return 'Centro-izquierda';
        if (bias <= 0.1) return 'Objetiva / Centro';
        if (bias < 0.3) return 'Centro-derecha';
        return 'Inclinación derecha';
    };

    const getBiasPosition = (bias) => ((bias + 1) / 2) * 100;

    const getFactualityColor = (f) => {
        if (f >= 0.85) return '#2ecc71';
        if (f >= 0.7) return '#f39c12';
        return '#e74c3c';
    };

    const getSourceBiasLabel = (bias) => {
        if (bias <= -0.3) return 'Izq';
        if (bias < -0.1) return 'C-Izq';
        if (bias <= 0.1) return 'Centro';
        if (bias < 0.3) return 'C-Der';
        return 'Der';
    };

    const getSourceBiasClass = (bias) => {
        if (bias <= -0.2) return 'source-bias-left';
        if (bias >= 0.2) return 'source-bias-right';
        return 'source-bias-center';
    };

    const related = newsData
        .filter(s => s.category === story.category && s.id !== story.id)
        .slice(0, 3);

    return (
        <div className="news-detail-page">
            <div className="detail-header">
                <Link to="/" className="back-link">&#8592; Volver</Link>
                <span className="detail-category-badge">{story.category}</span>
            </div>

            <article className="detail-article">
                <div className="detail-image-container">
                    <img
                        src={story.image}
                        alt={story.title}
                        width="1200"
                        height="600"
                        className="detail-hero-image"
                    />
                </div>

                <div className="detail-body">
                    <div className="detail-meta">
                        <span className="detail-time">{story.timestamp}</span>
                        {story.factuality && (
                            <span
                                className="detail-factuality"
                                style={{ backgroundColor: getFactualityColor(story.factuality) }}
                            >
                                {Math.round(story.factuality * 100)}% Factual
                            </span>
                        )}
                    </div>

                    <h1 className="detail-title">{story.title}</h1>
                    <p className="detail-summary">{story.summary}</p>

                    {story.body && story.body.length > 0 && (
                        <div className="detail-article-body">
                            {story.body.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    )}

                    <div className="detail-bias-section">
                        <h3>Espectro de Sesgo</h3>
                        <div className="detail-bias-labels">
                            <span>Izquierda</span>
                            <span>Objetiva</span>
                            <span>Derecha</span>
                        </div>
                        <div className="detail-bias-track" role="meter" aria-valuemin={-1} aria-valuemax={1} aria-valuenow={story.bias} aria-label={`Sesgo: ${getBiasLabel(story.bias)}`}>
                            <div
                                className="detail-bias-indicator"
                                style={{ left: `${getBiasPosition(story.bias)}%` }}
                            />
                        </div>
                        <p className="detail-bias-verdict">{getBiasLabel(story.bias)}</p>
                    </div>

                    <div className="detail-sources-section">
                        <h3>Fuentes ({story.sources.length})</h3>
                        <div className="detail-sources-grid">
                            {story.sources.map((source, i) => (
                                <div key={i} className="detail-source-card">
                                    <span className="detail-source-name">{source.name}</span>
                                    <span className={`detail-source-bias ${getSourceBiasClass(source.bias)}`}>
                                        {getSourceBiasLabel(source.bias)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </article>

            {related.length > 0 && (
                <section className="detail-related">
                    <h2>Noticias relacionadas en {story.category}</h2>
                    <div className="detail-related-grid">
                        {related.map(s => (
                            <NewsCard key={s.id} story={s} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default NewsDetail;
