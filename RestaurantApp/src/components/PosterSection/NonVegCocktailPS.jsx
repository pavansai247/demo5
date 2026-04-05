import "./PosterSection.css";

function PosterSection() {
    return (
        <section
            className="poster-section"
            style={{ backgroundImage: "url('/NonVegCocktailPS.jpeg')" }}
        >
            <div className="poster-overlay">

                {/* Logo Top Right */}
                <img src="/Logo.png" alt="logo" className="poster-logo" />

                {/* Note Box Bottom Right */}
                <div className="note-box">
                    <h3>Note:</h3>
                    <p>At Dining area Decoration Charges will be Extra.</p>
                    <p>Transport Charges will be extra (According to Distance)</p>
                    <p>Extra Plates will be charge 100%</p>
                </div>

            </div>
        </section>
    );
}

export default PosterSection;