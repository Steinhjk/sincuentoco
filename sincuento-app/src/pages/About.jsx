import AnimateIn from '../components/AnimateIn';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>Sobre Sincuento.co</h1>
                <p className="tagline">Informacion objetiva para un ciudadano informado.</p>
            </div>

            <div className="about-content">
                <AnimateIn>
                    <section className="about-section">
                        <h2>Nuestra Mision</h2>
                        <p>
                            Sincuento.co es una empresa privada dedicada a promover la objetividad
                            en los medios de comunicacion colombianos. Creemos que el acceso a
                            informacion veraz y sin sesgos es fundamental para una democracia sana
                            y ciudadanos empoderados.
                        </p>
                        <p>
                            En un mundo donde la polarizacion mediatica fragmenta la conversacion
                            publica, ofrecemos una plataforma que reune perspectivas diversas bajo
                            un mismo techo, permitiendote ver el panorama completo de cada historia.
                        </p>
                    </section>
                </AnimateIn>

                <section className="about-section">
                    <AnimateIn><h2>Como Funciona?</h2></AnimateIn>
                    <div className="how-it-works">
                        <AnimateIn delay={1}><div className="step">
                            <span className="step-number">1</span>
                            <h3>Agregamos</h3>
                            <p>Recopilamos articulos de mas de 20 fuentes colombianas.</p>
                        </div></AnimateIn>
                        <AnimateIn delay={2}><div className="step">
                            <span className="step-number">2</span>
                            <h3>Analizamos</h3>
                            <p>Evaluamos el sesgo politico de cada fuente de forma transparente.</p>
                        </div></AnimateIn>
                        <AnimateIn delay={3}><div className="step">
                            <span className="step-number">3</span>
                            <h3>Presentamos</h3>
                            <p>Te mostramos todas las perspectivas para que decidas por ti mismo.</p>
                        </div></AnimateIn>
                    </div>
                </section>

                <AnimateIn>
                    <section className="about-section">
                        <h2>Nuestros Valores</h2>
                        <ul className="values-list">
                            <li><strong>Transparencia:</strong> Mostramos abiertamente como clasificamos las fuentes.</li>
                            <li><strong>Independencia:</strong> No recibimos financiacion de partidos politicos ni grupos de interes.</li>
                            <li><strong>Accesibilidad:</strong> Creemos que la informacion objetiva debe estar al alcance de todos.</li>
                        </ul>
                    </section>
                </AnimateIn>

                <AnimateIn>
                    <section className="about-section contact">
                        <h2>Contactanos</h2>
                        <p>
                            Tienes preguntas, sugerencias o quieres colaborar?
                            Escribenos a <strong>contacto@sincuento.co</strong>
                        </p>
                    </section>
                </AnimateIn>
            </div>
        </div>
    );
};

export default About;
