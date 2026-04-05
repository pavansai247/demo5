import "./ThankYouSection.css";

function ThankYouSection() {
    return (
        <section
            className="thankyou-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="thankyou-overlay">

                {/* BIG LOGO */}
                <div className="thankyou-logo-wrap">
                    <img src="/Logo.png" alt="Kraft Kitchen Logo" className="thankyou-logo" />
                </div>

                {/* MAIN TEXT */}
                <div className="thankyou-text-wrap">
                    <h1 className="thankyou-title">Thank you Visit Again</h1>
                    <p className="thankyou-subtitle">
                        WE UNDERTAKE ALL KINDS OF CATERING ORDERS
                    </p>
                </div>

                {/* BOTTOM CONTACT INFO */}
                <div className="thankyou-footer-info">
                    <div className="footer-info-block">
                        <h4>Contact Us:</h4>
                        <p>+91 9966 996 455 / 9133 945 871</p>
                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-info-block">
                        <h4>Our Location :</h4>
                        <p>At Kukatpally, Hyderabad.</p>
                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-info-block">
                        <h4>Email ID :</h4>
                        <p>vrukshacateringservice@gmail.com</p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default ThankYouSection;