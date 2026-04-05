import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import VegPage from "./pages/VegPage";
import NonVegPage from "./pages/NonVegPage";
import BeveragesPage from "./pages/BeveragesPage";
import DessertsPage from "./pages/DessertsPage";
import AllItemsPage from "./pages/AllItemsPage";

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/veg" element={<VegPage />} />
            <Route path="/nonveg" element={<NonVegPage />} />
            <Route path="/beverages" element={<BeveragesPage />} />
            <Route path="/desserts" element={<DessertsPage />} />
            <Route path="/allitems" element={<AllItemsPage />} />
        </Routes>
    );
}

export default App;