import "./AllItems8.css";

const AllItems8 = () => {
    return (
        <section 
            className="allitems8-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >

            {/* LEFT COLUMN */}
            <div className="allitems8-column">
                <div className="allitems8-title">Breakfast</div>
                <ul>
                    <li>Idly</li>
                    <li>Thatta ka idly</li>
                    <li>WadaPongal</li>
                    <li>Upma</li>
                    <li>Tomato Bath</li>
                    <li>Poori</li>
                    <li>Plain Dosa</li>
                    <li>Masala Dosa</li>
                    <li>Onion Dosa</li>
                    <li>Rava Dosa</li>
                    <li>Butter Dosa</li>
                    <li>Paneer Butter Dosa</li>
                    <li>Pizza Dosa</li>
                    <li>Govind Dosa</li>
                    <li>Steam Dosa</li>
                    <li>Pesarattu</li>
                    <li>Bambino Upma</li>
                    <li>Poha</li>
                    <li>Bishi Beli Bath</li>
                    <li>Sabudana Kichidi</li>
                    <li>Guntha Pongulu</li>
                    <li>Bread Butter/Jam</li>
                    <li>Cornflakes With Milk</li>
                    <li>Rawa Kesari</li>
                    <li>Chutney & Samber</li>
                    <li>Karam Podi (Idly)</li>
                    <li>Alu Curry (For Puri)</li>
                    <li>Bread Omelette</li>
                </ul>
            </div>

            {/* RIGHT COLUMN */}
            <div className="allitems8-column">
                <ul className="allitems8-top-gap-list">
                    <li>English Breakfast</li>
                    <li>Tea</li>
                    <li>Bru Coffee</li>
                    <li>Milk</li>
                    <li>Apam with Veg. Stew</li>
                    <li>Kheema Dosa</li>
                    <li>Kheema Puri</li>
                    <li>Chicken Dosa</li>
                    <li>Chicken Sausages</li>
                    <li>Apam with Chicken Stew</li>
                </ul>

                <div className="allitems8-logo-wrap">
                    <img src="/Logo.png" alt="Kraft Kitchen Logo" className="allitems8-logo" />
                </div>
            </div>

        </section>
    );
};

export default AllItems8;