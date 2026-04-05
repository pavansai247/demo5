import NonVegSilerPS from "../components/PosterSection/NonVegSilverPS";
import NonVegGoldPS from "../components/PosterSection/NonVegGoldPS";
import NonVegPlatinumPS from "../components/PosterSection/NonVegPlatinumPS";
import NonVegCocktailPS from "../components/PosterSection/NonVegCocktailPS"
import NonVegSilverMenu from "../components/Menu/NonVeg/NonVegSilverMenu";
import NonVegGoldMenu from "../components/Menu/NonVeg/NonVegGoldMenu";
import NonVegPlatinumMenu from "../components/Menu/NonVeg/NonVegPlatinumMenu";
import NonVegCocktailMenu from "../components/Menu/NonVeg/NonVegCocktailMenu";
import NoteSection from "../components/NoteSection/NoteSection";

function NonVegPage() {
    return (
        <div>
            <NonVegSilerPS />
            <NonVegSilverMenu />

            <NonVegGoldPS />
            <NonVegGoldMenu />

            <NonVegPlatinumPS />
            <NonVegPlatinumMenu />

            <NonVegCocktailPS />
            <NonVegCocktailMenu />

            <NoteSection />

        </div>
    );
}

export default NonVegPage;