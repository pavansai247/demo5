import "./NoteSection.css";

function NoteSection() {
    return (
        <section className="note-section" style={{ backgroundImage: "url('/MenuBG.jpeg')" }}>
            <div className="note-content">

                {/* Logo */}
                <img src="/Logo.png" alt="logo" className="note-logo" />

                {/* Heading */}
                <h1 className="note-title">Note:</h1>

                {/* Points */}
                <div className="note-list">
                    <p>We Provide plates, Chafing dishes, spoons, glasses and other items required in dining section.</p>
                    <p>Party should arrange tables, Table cloth, frills and wash basins.</p>
                    <p>If the function held in function halls, party should provide crockery, cutlery, utensils, cleaning labour and tables etc.</p>
                    <p>Extra items will be charged (As per the choice of the items).</p>
                    <p>Party order will be taken for minimum 200 persons.</p>
                    <p>For live item’s orders should be minimum 300 person.</p>
                    <p>Extra plates will be charged 100%</p>
                    <p>Party should pay 10% as token advance and 75% amount must pay 10 days before. Remaining after completion of the function.</p>
                    <p>If the function cancels or postponed 10% of the total amount will be Deducted.</p>
                    <p>Children’s plate also counted.</p>
                </div>

            </div>
        </section>
    );
}

export default NoteSection;