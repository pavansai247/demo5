import Slider from "../components/Slider/Slider";
import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/HeroSection/HeroSection";
import ThankYouSection from "../components/ThankYouSection/ThankYouSection";

function HomePage() {
    return (
        <div>
            <Slider />
            <Navbar />
            <HeroSection />
            <ThankYouSection />
        </div>
    );
}

export default HomePage;