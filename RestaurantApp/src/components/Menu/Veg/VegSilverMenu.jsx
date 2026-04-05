import "./VegSilverMenu.css";

function VegSilverMenu() {
    return (
        <section
            id="veg-silver"
            className="veg-silver-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="veg-silver-content">
                <div className="menu-header">
                    <h1>VEG - STANDARD (OR)</h1>
                    <h1>SILVER MENU</h1>
                </div>

                <div className="menu-columns">
                    {/* Left Column */}
                    <div className="menu-left">
                        <ul>
                            <li><span>Sweet</span><span>One</span></li>
                            <li><span>Hot</span><span>One</span></li>
                            <li><span>Roti</span><span>One</span></li>
                            <li><span>Non Indian Wet Curry</span><span>One</span></li>
                            <li><span>Regular Wet Curry</span><span>One</span></li>
                            <li><span>Biryani / Spl. Rice</span><span>One</span></li>
                            <li><span>Plain Rice</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar</span><span>One</span></li>
                            <li><span>Fry</span><span>One</span></li>
                            <li><span>Pickles</span><span>One</span></li>
                            <li><span>Chutney</span><span>One</span></li>
                        </ul>
                    </div>

                    {/* Right Column */}
                    <div className="menu-right">
                        <h2>COMMON ITEMS:</h2>
                        <ul>
                            <li><span>Curd</span><span>One</span></li>
                            <li><span>Raitha</span><span>One</span></li>
                            <li><span>Salan</span><span>One</span></li>
                            <li><span>Papad</span><span>One</span></li>
                            <li><span>Plain Rice</span><span>One</span></li>
                            <li><span>Water Bottles</span><span>One</span></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Images */}
                <div className="menu-bottom-images">
                    <img src="/VegSilver1.jpeg" alt="Dish 1" />
                    <img src="/VegSilver2.jpeg" alt="Dish 2" />
                    <img src="/VegSilver3.jpeg" alt="Dish 3" />
                </div>
            </div>
        </section>
    );
}

export default VegSilverMenu;