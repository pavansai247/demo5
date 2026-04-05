import "./NonVegGoldMenu.css";

function NonVegGoldMenu() {
    return (
        <section
            className="nonveg-gold-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="nonveg-gold-content">

                {/* Main Columns */}
                <div className="nvg-columns">

                    {/* Left Side */}
                    <div className="nvg-left">
                        <h1>NON-VEG <br /> GOLD MENU</h1>

                        <ul>
                            <li><span>Welcome Drink</span><span>One</span></li>
                            <li><span>Regular Sweet</span><span>One</span></li>
                            <li><span>Regular Veg Starter</span><span>One</span></li>
                            <li><span>Non - Veg Starter</span><span>One</span></li>
                            <li><span>Roti</span><span>Two</span></li>
                            <li><span>Non Veg Curry</span><span>One</span></li>
                            <li><span>North Indian Veg Curry (C/M)</span><span>One</span></li>
                            <li><span>Special Veg Curry</span><span>One</span></li>
                            <li><span>Dum Biryani (C/M)</span><span>One</span></li>
                            <li><span>Veg Spl Rice / Biryani</span><span>One</span></li>
                            <li><span>Veg Fry</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar</span><span>One</span></li>
                            <li><span>Roti Chutney</span><span>One</span></li>
                            <li><span>Pickles / Powders</span><span>One</span></li>
                        </ul>

                        <div className="nvg-special-lines">
                            <p className="gold-line"><span>SPL. SWEETS</span><span>One</span></p>
                            <p className="black-line"><span>ICE CREAM</span><span>One</span></p>
                            <p className="gold-line"><span>SPL PAN</span><span>One</span></p>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="nvg-right">
                        <h2>COMMON ITEMS:</h2>

                        <ul>
                            <li><span>Curd</span><span></span></li>
                            <li><span>Raitha</span><span></span></li>
                            <li><span>Salan</span><span></span></li>
                            <li><span>Papad</span><span></span></li>
                            <li><span>Plain Rice</span><span></span></li>
                            <li><span>Water Bottles</span><span></span></li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Images */}
                <div className="nvg-bottom-images">
                    <img src="/NonVegGold1.PNG" alt="Dish 1" />
                    <img src="/NonVegGold2.jpeg" alt="Dish 2" />
                    <img src="/NonVegGold3.jpeg" alt="Dish 3" />
                </div>

            </div>
        </section>
    );
}

export default NonVegGoldMenu;