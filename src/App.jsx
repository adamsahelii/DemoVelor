import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CategoryRibbon from './components/CategoryRibbon.jsx';
import SkinConcerns from './components/SkinConcerns.jsx';
import BestSellers from './components/BestSellers.jsx';
import SplitCampaign from './components/SplitCampaign.jsx';
import RoutineSteps from './components/RoutineSteps.jsx';
import Brands from './components/Brands.jsx';
import TrustSection from './components/TrustSection.jsx';
import InstagramGallery from './components/InstagramGallery.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import useScrollReveal from './hooks/useScrollReveal.js';

export default function App() {
  // Reveals every [data-reveal] section as it scrolls into view
  useScrollReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryRibbon />
        <SkinConcerns />
        <BestSellers />
        <SplitCampaign />
        <RoutineSteps />
        <Brands />
        <TrustSection />
        <InstagramGallery />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
