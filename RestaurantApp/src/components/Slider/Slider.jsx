import { useEffect, useState } from "react";
import "./Slider.css";

const images = ["/Slider1.jpeg", "/Slider2.jpeg", "/Slider3.jpeg"];

function Slider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="slider">
            <div
                className="slider-wrapper"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((img, index) => (
                    <div
                        className="slide"
                        key={index}
                        style={{ backgroundImage: `url(${img})` }}
                    >
                        <div className="overlay">
                            <img src="/Logo.png" alt="logo" className="slide-logo" />
                            <p className="slide-text">Delicious Food, Delivered Fast</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="dots-container">
                {images.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${currentIndex === index ? "active" : ""}`}
                    ></span>
                ))}
            </div>
        </div>
    );
}

export default Slider;