import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>Sobre Sincuento.co</h1>
                <p className="tagline">Información objetiva para un ciudadano informado.</p>
            </div>

            <div className="about-content">
                <section className="about-section">
                    <h2>Nuestra Misión</h2>
                    <p>
                        Sincuento.co es una empresa privada dedicada a promover la objetividad
                        en los medios de comunicación colombianos. Creemos que el acceso a
                        información veraz y sin sesgos es fundamental para una democracia sana
                        y ciudadanos empoderados.
                    </p>
                    <p>
                        En un mundo donde la polarización mediática fragmenta la conversación
                        pública, ofrecemos una plataforma que reúne perspectivas diversas bajo
                        un mismo techo, permitiéndote ver el panorama completo de cada historia.
                    </p>
                </section>

                <section className="about-section">
                    <h2>¿Cómo Funciona?</h2>
                    <div className="how-it-works">
                        <div className="step">
                            <span className="step-number">1</span>
                            <h3>Agregamos</h3>
                            <p>Recopilamos artículos de más de 20 fuentes colombianas.</p>
                        </div>
                        <div className="step">
                            <span className="step-number">2</span>
                            <h3>Analizamos</h3>
                            <p>Evaluamos el sesgo político de cada fuente de forma transparente.</p>
                        </div>
                        <div className="step">
                            <span className="step-number">3</span>
                            <h3>Presentamos</h3>
                            <p>Te mostramos todas las perspectivas para que decidas por ti mismo.</p>
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <h2>Nuestros Valores</h2>
                    <ul className="values-list">
                        <li><strong>Transparencia:</strong> Mostramos abiertamente cómo clasificamos las fuentes.</li>
                        <li><strong>Independencia:</strong> No recibimos financiación de partidos políticos ni grupos de interés.</li>
                        <li><strong>Accesibilidad:</strong> Creemos que la información objetiva debe estar al alcance de todos.</li>
                    </ul>
                </section>

                <section className="about-section contact">
                    <h2>Contáctanos</h2>
                    <p>
                        ¿Tienes preguntas, sugerencias o quieres colaborar?
                        Escríbenos a <strong>contacto@sincuento.co</strong>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default About;
