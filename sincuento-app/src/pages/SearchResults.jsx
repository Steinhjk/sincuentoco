import { useSearchParams, Link } from 'react-router-dom';
import { newsData } from '../data/mockData';
import NewsCard from '../components/NewsCard';
import './SearchResults.css';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const normalizedQuery = query.toLowerCase().trim();

    const results = normalizedQuery.length >= 2
        ? newsData.filter(story =>
            story.title.toLowerCase().includes(normalizedQuery) ||
            story.summary.toLowerCase().includes(normalizedQuery) ||
            story.category.toLowerCase().includes(normalizedQuery) ||
            story.sources.some(s => s.name.toLowerCase().includes(normalizedQuery))
        )
        : [];

    return (
        <div className="search-results-page">
            <div className="search-header">
                <h1>Resultados para &ldquo;{query}&rdquo;</h1>
                <p>{results.length} {results.length === 1 ? 'noticia encontrada' : 'noticias encontradas'}</p>
            </div>

            {results.length > 0 ? (
                <div className="search-results-list">
                    {results.map(story => (
                        <NewsCard key={story.id} story={story} />
                    ))}
                </div>
            ) : (
                <div className="search-empty">
                    {normalizedQuery.length < 2 ? (
                        <p>Escribe al menos 2 caracteres para buscar.</p>
                    ) : (
                        <>
                            <p>No se encontraron noticias que coincidan con tu busqueda.</p>
                            <Link to="/" className="search-back-link">Volver al inicio</Link>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchResults;
