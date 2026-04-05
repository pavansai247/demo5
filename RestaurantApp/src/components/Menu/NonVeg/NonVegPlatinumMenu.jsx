import "./NonVegPlatinumMenu.css";

function NonVegPlatinumMenu() {
    return (
        <section
            className="nonveg-platinum-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="nonveg-platinum-content">

                {/* Top Images */}
                <div className="nvp-top-images">
                    <img src="/NonVegPlatinum1.jpeg" alt="Dish 1" />
                    <img src="/NonVegPlatinum2.jpeg" alt="Dish 2" />
                    <img src="/NonVegPlatinum3.jpeg" alt="Dish 3" />
                </div>

                {/* Main Content */}
                <div className="nvp-columns">

                    {/* LEFT */}
                    <div className="nvp-left">
                        <h1>NON-VEG <br /> PLATINUM MENU</h1>

                        <ul>
                            <li><span>Welcome Drink</span><span>Two</span></li>
                            <li><span>Veg Starters</span><span>Two</span></li>
                            <li><span>Non - Veg Starters</span><span>Two</span></li>
                            <li><span>Roti’s</span><span>Two</span></li>
                            <li><span>Non - Veg Curries</span><span>Two</span></li>
                            <li><span>Non - Veg Fry (C/F/P)</span><span>One</span></li>
                            <li><span>North Indian Curry Veg</span><span>One</span></li>
                            <li><span>Special Veg Curry</span><span>One</span></li>
                            <li><span>Egg Items</span><span>One</span></li>
                            <li><span>Non - Veg Biryani (C/M)</span><span>One</span></li>
                            <li><span>Veg Biryani (or) Spl Rice</span><span>One</span></li>
                            <li><span>Veg Fry</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar / Dalcha</span><span>One</span></li>
                            <li><span>Pickles / Powders</span><span>Two</span></li>
                        </ul>

                        {/* Bottom */}
                        <div className="nvp-special-lines">
                            <p className="purple-line"><span>SWEETS</span><span>Two</span></p>
                            <p className="black-line"><span>ICE CREAM</span><span>Two</span></p>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="nvp-right">
                        <h2>COMMON ITEMS:</h2>

                        <ul>
                            <li>Curd</li>
                            <li>Raitha</li>
                            <li>Salan</li>
                            <li>Papad</li>
                            <li>Plain Rice</li>
                            <li>Water Bottles</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default NonVegPlatinumMenu;