import VegSilerPS from "../components/PosterSection/VegSilverPS";
import VegGoldPS from "../components/PosterSection/VegGoldPS";
import VegPlatinumPS from "../components/PosterSection/VegPlatinumPS";
import VegSilverMenu from "../components/Menu/Veg/VegSilverMenu";
import VegGoldMenu from "../components/Menu/Veg/VegGoldMenu";
import VegPlatinumMenu from "../components/Menu/Veg/VegPlatinumMenu";
import NoteSection from "../components/NoteSection/NoteSection";

function VegPage() {
    return (
        <div>
            <VegSilerPS />
            <VegSilverMenu />

            <VegGoldPS />
            <VegGoldMenu />

            <VegPlatinumPS />
            <VegPlatinumMenu />

            <NoteSection />

        </div>
    );
}

export default VegPage;