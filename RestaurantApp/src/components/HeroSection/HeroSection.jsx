import "./HeroSection.css";

function HeroSection() {
    return (
        <section
            className="hero"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="hero-overlay">

                {/* Top Logo */}
                <div className="hero-top">
                    <img src="/Logo.png" alt="logo" className="hero-logo" />
                    <p className="hero-tagline">Delicious Food</p>
                </div>

                {/* Left Side Main Text */}
                <div className="hero-main-text">
                    <h1 className="hero-title">
                        CATERING <br /> MENU
                    </h1>

                    <p className="hero-subtitle">Bliss on a plate!!</p>

                    <p className="hero-undertake">
                        WE UNDERTAKE ALL KINDS OF CATERING ORDERS
                    </p>
                </div>

                {/* Bottom Info */}
                {/* <div className="hero-footer">
                    <p><strong>Contact Us:</strong> +91 9701 632 532 / 9989 588 880</p>
                    <p><strong>Our Location:</strong> At Madhapur, Hyderabad.</p>
                    <p><strong>Email ID:</strong> kraftkitchenfoods@gmail.com</p>
                </div> */}

            </div>
        </section>
    );
}

export default HeroSection;