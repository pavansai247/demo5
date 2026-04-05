import "./Desserts4.css";

function Desserts4() {
    return (
        <section
            className="fruit-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            {/* LOGO */}
            <img src="/Logo.png" alt="Kraft Kitchen Logo" className="fruit-logo" />

            {/* TRANSPARENT CONTENT BOX */}
            <div className="fruit-overlay-box">
                <div className="fruit-columns">

                    {/* INDIAN FRUITS */}
                    <div className="fruit-column">
                        <div className="fruit-heading">Indian fruits</div>
                        <ul>
                            <li>Apple</li>
                            <li>Pineapple</li>
                            <li>Sapota</li>
                            <li>Grapes</li>
                            <li>Black Grapes</li>
                            <li>Papaya</li>
                            <li>Water Melon</li>
                            <li>Musk Melon</li>
                            <li>Orange</li>
                            <li>Pears</li>
                            <li>Dates</li>
                            <li>Anjeer</li>
                            <li>Guava</li>
                            <li>Pomogranate</li>
                            <li>Mango</li>
                        </ul>
                    </div>

                    {/* IMPORTED FRUITS */}
                    <div className="fruit-column">
                        <div className="fruit-heading">Imported fruits</div>
                        <ul>
                            <li>Fuji Apple</li>
                            <li>Australian Grapes</li>
                            <li>Kiwi</li>
                            <li>Strawberry</li>
                            <li>Plums</li>
                            <li>Sweet Tamarind</li>
                            <li>Lichi</li>
                            <li>Dates</li>
                            <li>Pears</li>
                            <li>Red Guava</li>
                            <li>Green Guava</li>
                            <li>Peaches</li>
                            <li>Thailand Lichi</li>
                            <li>Persimmon</li>
                            <li>Fig</li>
                            <li>Mini Orange</li>
                            <li>Rambutan</li>
                            <li>Dragon Fruit</li>
                            <li>Mango Steam</li>
                            <li>Cherry</li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* NOTE BOX */}
            <div className="fruit-note-box">
                <h3>Note:</h3>
                <p>At Dining area Decoration Charges will be Extra.</p>
                <p>Transport Charges will be extra (According to Distance)</p>
                <p>Extra Plates will be charge 100%</p>
            </div>
        </section>
    );
}

export default Desserts4;