import "./VegGoldMenu.css";

function VegGoldMenu() {
    return (
        <section
            className="veg-gold-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="veg-gold-content">

                {/* Top Images */}
                <div className="top-images">
                    <img src="/VegGold1.WEBP" alt="Rice" />
                    <img src="/VegGold2.jpeg" alt="Curry" />
                    <img src="/VegGold3.jpeg" alt="Fried Rice" />
                </div>

                {/* Main Content */}
                <div className="gold-columns">

                    {/* Left Side */}
                    <div className="gold-left">
                        <h1>VEG - GOLD -STANDARD</h1>

                        <ul>
                            <li><span>Welcome Drink</span><span>One</span></li>
                            <p className="sub-text">(Any Fruit Juice)</p>

                            <li><span>Starter</span><span>One</span></li>
                            <li><span>Roti's</span><span>Two</span></li>
                            <li><span>Non - Indian Curries</span><span>Two</span></li>
                            <li><span>Regular Veg Curry</span><span>One</span></li>
                            <li><span>Biryani</span><span>One</span></li>
                            <li><span>Special Rice</span><span>One</span></li>
                            <li><span>Veg Fry</span><span>One</span></li>
                            <li><span>Special Veg Fry</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar</span><span>One</span></li>
                            <li><span>Rasam</span><span>One</span></li>
                            <li><span>Chutney</span><span>Two</span></li>
                            <li><span>Pickles</span><span>Two</span></li>
                        </ul>

                        <p className="sweet-line">SWEETS <span>Two</span></p>
                        <p className="ice-line">ICE CREAM <span>One</span></p>
                    </div>

                    {/* Right Side */}
                    <div className="gold-right">
                        <h2>COMMON ITEMS:</h2>

                        <ul>
                            <li><span>Plain Rice</span><span>One</span></li>
                            <li><span>Curd</span><span>One</span></li>
                            <li><span>Raitha</span><span>One</span></li>
                            <li><span>Green Salad</span><span>One</span></li>
                            <li><span>Papad</span><span>One</span></li>
                            <li><span>Water Bottles</span><span>One</span></li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default VegGoldMenu;