import "./AllItems3.css";

function AllItems3() {
    return (
        <section
            className="food-catalog-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="food-catalog-content">

                {/* LEFT COLUMN */}
                <div className="food-column">
                    <div className="food-box-title">Rotis</div>
                    <ul>
                        <li>Plain Poori</li>
                        <li>Palak Poori</li>
                        <li>Methi Poori</li>
                        <li>Masala Poori</li>
                        <li>Tandoor Roti</li>
                        <li>Baby Tandoor</li>
                        <li>Baby Naan</li>
                        <li>Rumali Roti</li>
                        <li>Palak Rumali</li>
                        <li>Butter Rumali</li>
                        <li>Plain Naan</li>
                        <li>Butter Naan</li>
                        <li>Pudina Naan</li>
                        <li>Mini Naan</li>
                        <li>Dil Naan(Garlic)</li>
                        <li>Masala Kulcha</li>
                        <li>Paneer Kulcha</li>
                        <li>Poodina Kulcha</li>
                        <li>Kerala Parota</li>
                        <li>Alu Parota</li>
                        <li>Mooli Parota</li>
                        <li>Puff Parota</li>
                        <li>Lacha Parota</li>
                        <li>Jawari Roti</li>
                        <li>Bhatoora</li>
                        <li>Pulka (Live)</li>
                        <li>Makkhai ki Roti</li>
                        <li>Sarva Pindi</li>
                    </ul>

                    <div className="food-box-title mt">Chat</div>
                    <ul>
                        <li>Bhel Poori</li>
                        <li>Paani Poori</li>
                        <li>Pav Bhaji</li>
                        <li>Pudhina Paani Poori</li>
                        <li>Dhahi Poori</li>
                        <li>Ragda Cutlet</li>
                        <li>Ragda Samosa</li>
                        <li>Dhahi Wada</li>
                        <li>Malai Dhahi Wada</li>
                        <li>Dhahi Papidi</li>
                        <li>Bread Sandwich</li>
                        <li>Paneer Tikka</li>
                        <li>Pineapple Tikka</li>
                        <li>Mushroom Tikka</li>
                        <li>Baby Corn</li>
                        <li>TikkaAlu Tikka</li>
                        <li>Masala Dosa</li>
                    </ul>
                </div>

                {/* MIDDLE COLUMN */}
                <div className="food-column">
                    <ul>
                        <li>Butter Dosa</li>
                        <li>Plain Dosa</li>
                        <li>Paneer Dosa</li>
                        <li>Pesarattu</li>
                        <li>Moonglet</li>
                        <li>Chole Bathoora</li>
                        <li>Raj Bhog</li>
                        <li>Hole Dhahi Wada</li>
                        <li>Angoori Dhahi Wada</li>
                        <li>Raj Kachori</li>
                        <li>Alu Laccha Tokri</li>
                        <li>Kadai Samosa</li>
                        <li>Wada Pav</li>
                        <li>Nellore Wada</li>
                        <li>Kadai Badam Milk</li>
                        <li>Kesar Jilebi</li>
                    </ul>

                    <div className="food-box-title mt">Chinese (Veg).</div>
                    <ul>
                        <li>Veg. Spring Roll</li>
                        <li>Shanghai Roll</li>
                        <li>Dragon Roll</li>
                        <li>Veg. Bullets</li>
                        <li>Veg. Manchurian</li>
                        <li>Gobi Manchurian</li>
                        <li>Babycorn Manchurian</li>
                        <li>Paneer Manchurian</li>
                        <li>Veg. Stick</li>
                        <li>Gold Coin</li>
                        <li>Alu 65</li>
                        <li>Gobi 65</li>
                        <li>Babycorn 65</li>
                        <li>Babycorn Pakoda</li>
                        <li>Paneer Pakoda</li>
                        <li>Sweetcorn Pakoda</li>
                        <li>Veg. Corn Soup</li>
                        <li>Sweet Corn Soup</li>
                        <li>Tomato Soup</li>
                        <li>Hot & Sour Soup (Veg.)</li>
                        <li>Veg. Fried Rice</li>
                        <li>Mexican Rice</li>
                        <li>Mongolian Rice</li>
                        <li>Shezwan Rice</li>
                        <li>Bamboo Rice</li>
                        <li>Schezwan Noodles</li>
                        <li>Veg. Soft Noodles</li>
                        <li>Fried Noodles</li>
                        <li>Hongkong Noodles</li>
                        <li>Mongolian Noodles</li>
                    </ul>
                </div>

                {/* RIGHT COLUMN */}
                <div className="food-column">
                    <ul>
                        <li>Singapore Noodles</li>
                        <li>Hot Garlic Sauce</li>
                        <li>American Chopsoy</li>
                        <li>Veg. Chow Chow</li>
                        <li>Veg Manchurian (Wet)</li>
                        <li>Mongolian Hok Pok</li>
                        <li>Thai Veg. (Wet)</li>
                        <li>Chilly Veg (Wet)</li>
                        <li>Chilli Paneer</li>
                        <li>Veg. Momos</li>
                    </ul>

                    <div className="food-box-title mt">Chinese Non-Veg.</div>
                    <ul>
                        <li>Chicken Hot & Sour Soup</li>
                        <li>Chicken Corn Soup</li>
                        <li>Egg Fried Rice</li>
                        <li>Chicken Fried Rice</li>
                        <li>Mixed Fried Rice</li>
                        <li>American Chopsoy (Non-Veg)</li>
                        <li>Chilly Chicken Wet</li>
                        <li>Chicken Manchurian Wet</li>
                        <li>Schezwan Chicken Wet</li>
                        <li>Chicken Sizzler</li>
                        <li>Garlic Chicken (Dry & Wet)</li>
                        <li>Chicken Bhel Stick</li>
                        <li>Chicken Saate</li>
                        <li>Chicken Momos</li>
                    </ul>

                    <div className="food-box-title mt">Punjabi Dhaba</div>
                    <ul>
                        <li>Butter Chicken</li>
                        <li>Anda Bhurji</li>
                        <li>Sarson ka Saag</li>
                        <li>Makki ki Roti</li>
                        <li>Amritsari Kulcha</li>
                        <li>Punjabi Chole</li>
                        <li>Dal Makhni</li>
                        <li>Kada Pakoda</li>
                        <li>Dal Fry</li>
                        <li>Paneer Bhurji</li>
                        <li>Lababdar Paneer</li>
                        <li>Lichi Diwani</li>
                        <li>Dal Tadka</li>
                        <li>Chana Pindi</li>
                    </ul>
                </div>

            </div>
        </section>
    );
}

export default AllItems3;