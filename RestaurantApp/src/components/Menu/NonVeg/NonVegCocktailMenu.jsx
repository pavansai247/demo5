import "./NonVegCocktailMenu.css";

function NonVegCocktailMenu() {
    return (
        <section
            className="nonveg-cocktail-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="nonveg-cocktail-content">

                {/* Main Content */}
                <div className="nvc-columns">

                    {/* LEFT */}
                    <div className="nvc-left">
                        <h1>NON-VEG <br /> COCKTAIL MENU</h1>

                        <ul>
                            <li><span>Welcome Drink</span><span>Three</span></li>
                            <li><span>Veg Starter’s</span><span>Three</span></li>
                            <li><span>Non Veg Starter’s</span><span>Three</span></li>
                            <li><span>Veg Soup</span><span>One</span></li>
                            <li><span>Non Veg Soup</span><span>One</span></li>
                            <li><span>Roti’s</span><span>Three</span></li>
                            <li><span>Non - Veg Curries</span><span>Two</span></li>
                            <li><span>Sea Food Fry</span><span>One</span></li>
                            <li><span>C/M Fry</span><span>One</span></li>
                            <li><span>Special Veg Curry</span><span>One</span></li>
                            <li><span>Regular Veg Curry</span><span>One</span></li>
                            <li><span>Non - Veg Biryani</span><span>Two</span></li>
                            <li><span>Veg Biryani / Spl Rice</span><span>One</span></li>
                            <li><span>Egg Item</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar</span><span>One</span></li>
                            <li><span>Chutney</span><span>Two</span></li>
                            <li><span>Pickles</span><span>Two</span></li>
                        </ul>

                        {/* Footer lines */}
                        <div className="nvc-special-lines">
                            <p className="black-line"><span>SWEETS</span><span>Three</span></p>
                            <p className="green-line"><span>ICE CREAM</span><span>Two</span></p>
                            <p className="black-line"><span>SWEET PAN</span><span>One</span></p>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="nvc-right">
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

                {/* Bottom Images */}
                <div className="nvc-bottom-images">
                    <img src="/NonVegCocktail1.jpeg" alt="Dish 1" />
                    <img src="/NonVegCocktail2.jpeg" alt="Dish 2" />
                    <img src="/NonVegCocktail3.jpeg" alt="Dish 3" />
                </div>

            </div>
        </section>
    );
}

export default NonVegCocktailMenu;