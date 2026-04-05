import "./NonVegSilverMenu.css";

function NonVegSilverMenu() {
    return (
        <section
            className="nonveg-silver-menu"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="nonveg-silver-content">

                {/* Top Images */}
                <div className="nv-top-images">
                    <img src="/NonVegSilver1.jpeg" alt="Dish 1" />
                    <img src="/NonVegSilver2.jpeg" alt="Dish 2" />
                    <img src="/NonVegSilver3.jpeg" alt="Dish 3" />
                </div>

                {/* Main Content */}
                <div className="nv-columns">

                    {/* Left Side */}
                    <div className="nv-left">
                        <h1>NON-VEG <br /> SILVER MENU</h1>

                        <ul>
                            <li><span>Regular Veg Starter</span><span>One</span></li>
                            <li><span>Roti</span><span>One</span></li>
                            <li><span>Chicken (or) Mutton Curry</span><span>One</span></li>
                            <li><span>Regular Veg Curry</span><span>One</span></li>
                            <li><span>Chicken or Mutton Biryani</span><span>One</span></li>
                            <li><span>Egg Fry (or) Curry</span><span>One</span></li>
                            <li><span>North Indain Veg Curry</span><span>One</span></li>
                            <li><span>Veg Fry</span><span>One</span></li>
                            <li><span>Dal</span><span>One</span></li>
                            <li><span>Sambha</span><span>One</span></li>
                            <li><span>Roti Chutney</span><span>One</span></li>
                            <li><span>Pickles / Powders</span><span>One</span></li>
                        </ul>

                        <div className="nv-special-lines">
                            <p className="blue-line"><span>SWEETS</span><span>One</span></p>
                            <p className="black-line"><span>ICE CREAM</span><span>One</span></p>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="nv-right">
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
            </div>
        </section>
    );
}

export default NonVegSilverMenu;