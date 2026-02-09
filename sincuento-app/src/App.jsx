import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

const Home = lazy(() => import('./pages/Home'));
const Trending = lazy(() => import('./pages/Trending'));
const Categories = lazy(() => import('./pages/Categories'));
const About = lazy(() => import('./pages/About'));
const NewsDetail = lazy(() => import('./pages/NewsDetail'));
const SearchResults = lazy(() => import('./pages/SearchResults'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
    <div className="page-loader">
        <div className="loader-spinner" />
    </div>
);

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <div className="App">
          <a href="#main-content" className="skip-link">Ir al contenido principal</a>
          <Navbar />
          <main id="main-content" className="main-content">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tendencias" element={<Trending />} />
                <Route path="/categorias" element={<Categories />} />
                <Route path="/sobre-nosotros" element={<About />} />
                <Route path="/noticia/:id" element={<NewsDetail />} />
                <Route path="/buscar" element={<SearchResults />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <footer>
            <div className="footer-container">
              <Link to="/" className="footer-logo">Sincuento<span>.co</span></Link>
              <p className="footer-copy">
                &copy; {new Date().getFullYear()} Sincuento.co - Informacion Objetiva para Colombia.
              </p>
            </div>
          </footer>
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
