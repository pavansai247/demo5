import "./AllItems7.css";

function AllItems7() {
    return (
        <section
            className="sweets-desserts-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="sweets-desserts-content">

                {/* LEFT COLUMN */}
                <div className="sweet-column">
                    <ul className="top-gap-list">
                        <li>Tomato Rasam</li>
                        <li>Miryala Rasam</li>
                        <li>Beetroot Rasam</li>
                        <li>Pachi Pulusu</li>
                        <li>Udipi Rasam</li>
                        <li>Majjiga Pulusu</li>
                        <li>Kadi Pakoda</li>
                    </ul>

                    <div className="sweet-title mt">Pickles, Chutneys & Powders</div>
                    <ul>
                        <li>Dosa Avakaya</li>
                        <li>Gobi Avakaya</li>
                        <li>Donda Avakaya</li>
                        <li>Mango Avakaya</li>
                        <li>Lime Pickle</li>
                        <li>Mixed Veg. Pickle</li>
                        <li>Gongoora Pickle</li>
                        <li>Gongoora Chutney</li>
                        <li>Tomato Pickle</li>
                        <li>Tomato Chutney</li>
                        <li>Cabbage Chutney</li>
                        <li>Carrot Chutney</li>
                        <li>Allam Chutney</li>
                        <li>Beerakaya Chutney</li>
                        <li>Dosakaya Chutney</li>
                        <li>Vankaya Dosakaya Chutney</li>
                        <li>Pudina Chutney Pudina</li>
                        <li>Coconut Chutney</li>
                        <li>Coconut Chutney</li>
                        <li>Mango Coconut Chutney</li>
                        <li>Chukkakura Chutney</li>
                        <li>Kothimeera Chutney</li>
                        <li>Munagaku Pachadi Kandi</li>
                        <li>PodiNallakaram Podi</li>
                        <li>Kariyepak Podi</li>
                        <li>Putnaala Podi</li>
                        <li>Kobbari Kaaram Podi</li>
                        <li>Nuvvula Kaaram</li>
                        <li>Ellipaya Kaaram</li>
                    </ul>

                    <div className="sweet-title mt">Raitha</div>
                    <ul>
                        <li>Onion Raitha</li>
                        <li>Mixed Raitha</li>
                        <li>Keera Raitha</li>
                        <li>Tomato Raitha</li>
                        <li>Boondi Raitha</li>
                        <li>Potlakaya Raitha</li>
                        <li>Onion Raitha</li>
                        <li>Pineapple Raitha</li>
                    </ul>
                </div>

                {/* MIDDLE COLUMN */}
                <div className="sweet-column">
                    <div className="sweet-title">Papads</div>
                    <ul>
                        <li>Plain Papad</li>
                        <li>Masala Papad</li>
                        <li>Vadiyalu</li>
                        <li>Curd Chillies</li>
                        <li>Alu Chips</li>
                        <li>Fryums</li>
                        <li>Disco Papads</li>
                    </ul>

                    <div className="sweet-title mt">Salads</div>
                    <ul>
                        <li>Veg. Salad</li>
                        <li>Sprouted Salad</li>
                        <li>Alu Chana Chat</li>
                        <li>Chana Chat</li>
                        <li>Pasta Salad</li>
                        <li>Tandoori Salad</li>
                        <li>Russian Salad</li>
                        <li>Cabbage Lemon Salad</li>
                        <li>Mexican Egg Salad</li>
                        <li>Peanut Salad</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default AllItems7;