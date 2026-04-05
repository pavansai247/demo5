import Desserts1 from "../components/DessertsSection/Desserts1";
import Desserts2 from "../components/DessertsSection/Desserts2";
import Desserts3 from "../components/DessertsSection/Desserts3";
import Desserts4 from "../components/DessertsSection/Desserts4";
import Desserts1PS from "../components/PosterSection/Desserts1PS";
import Desserts2PS from "../components/PosterSection/Desserts2PS";
import Desserts3PS from "../components/PosterSection/Desserts3PS";
import Desserts4PS from "../components/PosterSection/Desserts4PS";

function DessertsPage() {
    return (
        <div>
            <Desserts1PS />
            <Desserts1 />

            <Desserts2PS />
            <Desserts2 />

            <Desserts3PS />
            <Desserts3 />

            <Desserts4PS />
            <Desserts4 />
        </div>
    );
}

export default DessertsPage;