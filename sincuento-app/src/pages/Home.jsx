import NewsFeed from '../components/NewsFeed';
import Sidebar from '../components/Sidebar';
import MobileSidebar from '../components/MobileSidebar';
import AnimateIn from '../components/AnimateIn';
import HeroSlider from '../components/HeroSlider';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero">
                <HeroSlider />
                <div className="hero-content">
                    <h1>Ve todas las perspectivas. <span>Decide tu mismo.</span></h1>
                    <p>
                        Sincuento.co reune noticias de multiples fuentes colombianas para mostrarte
                        como se cubre cada historia desde diferentes angulos politicos.
                        Transparencia mediatica al alcance de todos.
                    </p>
                    <div className="hero-stats">
                        <AnimateIn delay={1}><div className="stat">
                            <span className="stat-number">20+</span>
                            <span className="stat-label">Fuentes analizadas</span>
                        </div></AnimateIn>
                        <AnimateIn delay={2}><div className="stat">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Transparencia</span>
                        </div></AnimateIn>
                        <AnimateIn delay={3}><div className="stat">
                            <span className="stat-number">0</span>
                            <span className="stat-label">Publicidad oculta</span>
                        </div></AnimateIn>
                    </div>
                </div>
            </section>
            <MobileSidebar />
            <div className="home-content">
                <NewsFeed />
                <Sidebar />
            </div>
        </div>
    );
};

export default Home;
