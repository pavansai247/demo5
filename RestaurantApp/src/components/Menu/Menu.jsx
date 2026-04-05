import "./Menu.css";

function Menu({ id, title, subtitle, backgroundImage }) {
    return (
        <section
            id={id}
            className="menu-screen"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="menu-overlay">
                <h1 className="menu-title">{title}</h1>
                <p className="menu-subtitle">{subtitle}</p>
            </div>
        </section>
    );
}

export default Menu;