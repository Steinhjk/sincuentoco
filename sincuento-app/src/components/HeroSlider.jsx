import { useState, useEffect } from 'react';
import './HeroSlider.css';

const images = [
    "https://images.unsplash.com/photo-1540317580384-e5d43867ce60?q=80&w=1600&auto=format&fit=crop", // Colombia City/Landscape
    "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1600&auto=format&fit=crop", // Nature/People
    "https://images.unsplash.com/photo-1583301286816-f4f0c0832cd1?q=80&w=1600&auto=format&fit=crop"  // Coffee/Landscape
];

const HeroSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="hero-slider">
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`hero-slide ${index === currentIndex ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${img})` }}
                />
            ))}
            <div className="hero-overlay" />
        </div>
    );
};

export default HeroSlider;
