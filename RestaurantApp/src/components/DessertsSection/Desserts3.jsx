import "./Desserts3.css";

function Desserts3() {
    return (
        <section
            className="mithai-mela-section"
            style={{ backgroundImage: "url('/MenuBG.jpeg')" }}
        >
            <div className="mithai-mela-container">

                {/* TOP IMAGES */}
                <div className="mithai-top-images">
                    <div className="mithai-top-frame">
                        <img src="/Mithai3.jpeg" alt="Mithai" />
                    </div>
                    <div className="mithai-top-frame">
                        <img src="/Mithai2.jpeg" alt="Dry Fruits" />
                    </div>
                </div>

                {/* TITLE */}
                <h1 className="mithai-main-title">Mithai Mela</h1>

                {/* CONTENT */}
                <div className="mithai-columns">

                    {/* LEFT */}
                    <div className="mithai-column">
                        <div className="mithai-heading">Dry Fruit Items - Any 2</div>
                        <ul>
                            <li>Badam Katli</li>
                            <li>Badam Tulip</li>
                            <li>Badam Pista Katli</li>
                            <li>Kaju Katli</li>
                            <li>Dry Fruit Tacos</li>
                            <li>Dry Fruit Gulkand Glory</li>
                            <li>Dry Fruit Jelly</li>
                            <li>Dry Fruit Sandwich</li>
                            <li>Dry Fruit Dil Pasand</li>
                            <li>Dry Fruit Navratan</li>
                            <li>Dry Fruit Manpasand</li>
                            <li>Dry Fruit Anjeer Cone</li>
                            <li>Dry Fruit Anjeer Flower</li>
                            <li>Dry Fruit Anjeer Box</li>
                            <li>Meenakshi</li>
                            <li>Ferraro</li>
                            <li>Dry Food Puff</li>
                            <li>Badam Ball</li>
                        </ul>

                        <div className="mithai-bottom-img-wrap">
                            <div className="mithai-bottom-frame">
                                <img src="/Mithai1.jpeg" alt="Sweet Dish" />
                            </div>
                        </div>
                    </div>

                    {/* MIDDLE */}
                    <div className="mithai-column">
                        <div className="mithai-heading">Live Items - Any 2</div>
                        <ul>
                            <li>Tawa Mithai</li>
                            <li>Mango Tango</li>
                            <li>Pancharatan Halwa</li>
                            <li>Motichur +Disco Jamoon Mix</li>
                            <li>Gulabi Chat</li>
                            <li>Dry Fruit Taka Tak</li>
                            <li>Baked Badam Naan</li>
                            <li>Baked Badam Pizza</li>
                            <li>Baked Rasgulla</li>
                            <li>Baked Ganga Jamuna Saraswati</li>
                            <li>Tawa Jamoon Rabdi</li>
                            <li>Carrot Halwa</li>
                            <li>Gazar ka Halwa</li>
                            <li>Paneer Jilebi</li>
                            <li>Hot Jilebi Rabdi</li>
                            <li>Gulab Chat</li>
                            <li>Imbarthi (Black gram)</li>
                            <li>Dry Fruit Churmur</li>
                            <li>Sussi Pussi Roll</li>
                            <li>Punnappa</li>
                            <li>Badam Paniharam</li>
                            <li>Badam Fry Laddu</li>
                            <li>Dry Fruit Bhel Puri</li>
                            <li>Faluda Angoori</li>
                            <li>Fry Malai Puri</li>
                            <li>Ganga Jamuna Saraswati</li>
                            <li>Cham Cham Patiyala</li>
                            <li>Rasgulla Patiyala</li>
                            <li>Badam Pizza</li>
                            <li>Baked Malpua</li>
                            <li>Baked Kumblapeta</li>
                            <li>Gajar Chuprustam</li>
                        </ul>
                    </div>

                    {/* RIGHT */}
                    <div className="mithai-column">
                        <div className="mithai-heading">Bengali Fancy Items</div>
                        <ul>
                            <li>Litchi Gulla [Pot</li>
                            <li>Anjeer Anar Tofha</li>
                            <li>Litchi Chamcham</li>
                            <li>Tiranga Chamcham</li>
                            <li>Indrapuri</li>
                            <li>Litchi Malai Gulla</li>
                            <li>Strawberry Duet</li>
                            <li>Pineapple Butterfly</li>
                            <li>Choco Chamcham</li>
                            <li>Mango Gul</li>
                            <li>Duddh Gulla</li>
                            <li>Chatpat Rasgulla</li>
                            <li>Strawberry Rasgulla</li>
                            <li>Orange Rasgulla</li>
                            <li>Pastries</li>
                            <li>Triffle Pudding</li>
                            <li>Fruit Chamcham</li>
                            <li>Fruit Fantasy (Bowl)</li>
                            <li>Petha Orange Roll</li>
                            <li>Petha Litchi Pan</li>
                            <li>Petha Sandwich</li>
                            <li>Navratan Petha</li>
                            <li>Lacha Laddu</li>
                            <li>Ras Malai</li>
                            <li>Raat ki Raani</li>
                            <li>Malai Roll</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Desserts3;