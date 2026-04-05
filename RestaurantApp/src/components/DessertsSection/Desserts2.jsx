import "./Desserts2.css";

function Desserts2() {
    return (
        <section
            className="breakfast-icecream-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="breakfast-icecream-content">

                {/* LEFT COLUMN */}
                <div className="breakfast-column">
                    <div className="breakfast-title">Mouses</div>
                    <ul>
                        <li>Chocolate</li>
                        <li>Strawberry</li>
                        <li>Mango</li>
                        <li>Lychee</li>
                        <li>Choco Oreo</li>
                    </ul>

                    <div className="breakfast-title mt">Cup Cakes</div>
                    <ul>
                        <li>Vanilla</li>
                        <li>Chocolate</li>
                        <li>Red Valley</li>
                        <li>Orange</li>
                        <li>Pineapple</li>
                    </ul>

                    <div className="breakfast-title mt">Regular Ice Creams</div>
                    <ul>
                        <li>Vannila</li>
                        <li>Strawberry</li>
                        <li>Orange</li>
                        <li>Pineapple</li>
                        <li>Mango</li>
                        <li>Chocolate Ripple</li>
                        <li>Strawberry Ripple</li>
                    </ul>

                    <div className="breakfast-title mt">Special Ice Creams</div>
                    <ul>
                        <li>Chocolate</li>
                        <li>Mango</li>
                        <li>Seethapal</li>
                        <li>Choco Chips</li>
                        <li>Pista</li>
                        <li>Butter Scotch</li>
                        <li>Kulfi Malai</li>
                        <li>Honeymoon Delight</li>
                        <li>Pajna Chikki</li>
                        <li>Honey Almond</li>
                        <li>Dry Fruit Temptation</li>
                        <li>Mello Jello</li>
                        <li>Berry Bonanza</li>
                        <li>Black Current</li>
                        <li>Anjeer Badam</li>
                        <li>Caremel Nuts</li>
                        <li>Choco Roco</li>
                        <li>Bon Bon Stick</li>
                        <li>Belgium Dark Chocolate</li>
                        <li>Jamaican Choco Fudge</li>
                        <li>Mini Choco Bar</li>
                        <li>Mini Cone</li>
                    </ul>
                </div>

                {/* MIDDLE COLUMN */}
                <div className="breakfast-column">
                    <ul className="top-gap-list">
                        <li>Orange Bar</li>
                        <li>Mango Bar</li>
                        <li>Cassata</li>
                        <li>Single Sundaes</li>
                        <li>Double Sundaes</li>
                        <li>Mixed Fruit Sundaes</li>
                        <li>Ice Cream Mela</li>
                        <li>Cream Stone</li>
                        <li>Mango Duet Stick</li>
                        <li>Choco Bar Stick</li>
                        <li>Raspberry Stick</li>
                        <li>King Cone Chocolate</li>
                        <li>King Cone Butterscotch</li>
                        <li>Matka Kulfi</li>
                        <li>Black Forest Ice Cream Cake</li>
                        <li>Kulfi Stick</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Desserts2;