import "./Desserts1.css";

const Desserts1 = () => {
    return (
        <section className="desserts-section" style={{ backgroundImage: "url('/MenuBG.jpeg')" }}>

            {/* LEFT COLUMN */}
            <div className="desserts-column">
                <div className="desserts-title">Regular Sweets</div>
                <ul>
                    <li>Gulab Jamoon</li>
                    <li>Kala Jamoon</li>
                    <li>Disco Jamoon</li>
                    <li>Baadhusha</li>
                    <li>Mothichur Laddu</li>
                    <li>Boondi Laddu</li>
                    <li>Mysore Pak</li>
                    <li>Milk Mysore Pak</li>
                    <li>Madatha Kaaja</li>
                    <li>Kakinada Kaaja</li>
                    <li>Jhangri</li>
                    <li>Jilebi</li>
                    <li>Mini Jilebi</li>
                    <li>Khova Burfi</li>
                    <li>Khova Garjelu</li>
                    <li>Malai Roll</li>
                    <li>Kaddu Ka Kheer</li>
                    <li>Kaddu Ka Halwa</li>
                    <li>Carrot Halwa</li>
                    <li>Gaajar Ka Halwa</li>
                    <li>Gummadi Kaya Halwa</li>
                </ul>
            </div>

            {/* RIGHT COLUMN */}
            <div className="desserts-column">

                <ul className="top-gap">
                    <li>Double Ka Meeta</li>
                    <li>Rice Phirni</li>
                    <li>Bobbatlu/Bakshalu</li>
                    <li>Poornam Boorelu</li>
                    <li>Chocolate Burfi</li>
                    <li>Sweet Pongal</li>
                </ul>

                <div className="desserts-title">SpL. Sweets / Desserts</div>
                <ul>
                    <li>Fruit Salad Custard</li>
                    <li>Khubhani Ka Meeta</li>
                    <li>Sabid Khubhani Ka Meeta</li>
                    <li>Khubhani Tripple</li>
                    <li>Apricot Delight</li>
                    <li>Tawa Mithai</li>
                    <li>Tawa Jamun</li>
                    <li>Jilebi With Rabdi</li>
                    <li>Mango Rabdi</li>
                    <li>Dryfruit Rabdi</li>
                    <li>Fruit Rabdi</li>
                    <li>Jamun Rabdi</li>
                    <li>Rasgulla</li>
                    <li>Baked Rasgulla</li>
                    <li>Ras Malai</li>
                    <li>Ras Madhuri</li>
                    <li>Raaj Bhog</li>
                    <li>Paneer Jilebi</li>
                    <li>Kesari Jilebi</li>
                    <li>Angoori Ras Malai</li>
                    <li>Basaundi</li>
                    <li>Lichi Gulla</li>
                    <li>Lichi Ferney</li>
                    <li>Maal Puva</li>
                    <li>Indra Poori</li>
                    <li>Pan Peta</li>
                    <li>Nawabi Fruit Salad</li>
                    <li>Sticky Date Pudding</li>
                    <li>Umali Pudding</li>
                    <li>Kaddu Ka Rishtha</li>
                    <li>Gile Firdous</li>
                </ul>

                <div className="desserts-title">Continental Desserts</div>
                <ul>
                    <li>Tiramisu</li>
                    <li>Panna Cotta</li>
                    <li>Citrus Chocolate Vene</li>
                    <li>Creme Brulee</li>
                    <li>Fruit Alaska</li>
                    <li>Fruit Cream Faluds</li>
                    <li>Nutty Choco Brownie</li>
                    <li>Umali Pudding</li>
                </ul>

            </div>

        </section>
    );
};

export default Desserts1;