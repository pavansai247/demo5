import "./VegPlatinumMenu.css";

function VegPlatinumMenu() {
    return (
        <section
            className="veg-platinum-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="veg-platinum-content">

                {/* Main Columns */}
                <div className="platinum-columns">

                    {/* Left Side */}
                    <div className="platinum-left">
                        <h1>VEG - PLATINUM MENU</h1>

                        <ul>
                            <li><span>Welcome Drink</span><span></span></li>
                            <li><span>Spl. Starter</span><span>Two</span></li>
                            <li><span>Regular Starters</span><span>One</span></li>
                            <li><span>Regular Sweet</span><span>One</span></li>
                            <li><span>Roti’s</span><span>Two</span></li>
                            <li><span>North Indian Curries</span><span>Two</span></li>
                            <li><span>South Indian Curries</span><span>Two</span></li>
                            <li><span>Dum Biryani</span><span>One</span></li>
                            <li><span>Special Rice</span><span>One</span></li>
                            <li><span>Chinese Noodles / Rice</span><span>One</span></li>
                            <li><span>Veg Fry (Oil Fry & Dum Fry)</span><span>Two</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambhar / Pappucharu</span><span>One</span></li>
                            <li><span>Rasam / Pachipulusu</span><span>One</span></li>
                            <li><span>Chutney</span><span>Two</span></li>
                            <li><span>Pickles / Powders</span><span>Two</span></li>
                        </ul>

                        <div className="special-lines">
                            <p className="green-line"><span>SWEETS</span><span>Two</span></p>
                            <p className="black-line"><span>ICE CREAM</span><span>Two</span></p>
                            <p className="green-line"><span>SWEET PAN</span><span></span></p>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="platinum-right">
                        <h2>COMMON ITEMS:</h2>

                        <ul>
                            <li><span>Plain Rice</span><span></span></li>
                            <li><span>Curd</span><span></span></li>
                            <li><span>Raitha</span><span></span></li>
                            <li><span>Papad</span><span></span></li>
                            <li><span>Salan</span><span></span></li>
                            <li><span>Water Bottles</span><span></span></li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Images */}
                <div className="platinum-bottom-images">
                    <img src="/VegPlatinum1.WEBP" alt="Dish 1" />
                    <img src="/VegPlatinum2.jpeg" alt="Dish 2" />
                    <img src="/VegPlatinum3.jpeg" alt="Dish 3" />
                </div>

            </div>
        </section>
    );
}

export default VegPlatinumMenu;