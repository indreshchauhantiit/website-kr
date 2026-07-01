import './App.css';
import Hero from './components/Hero/Hero';
import HeroSection from "./components/Hero/HeroSection";
import WhyChoose from "./components/Hero/WhyChoose";
import FeatureCard from "./components/Hero/FeatureCard";
import IntegrationSection from "./components/Hero/IntegrationSection";
import FAQSection from "./components/Hero/FAQSection";

function App() {
  return (
    <div className="App">
      <Hero />
      <HeroSection />
      <WhyChoose />
      <FeatureCard />
      <IntegrationSection />
      <FAQSection />
    </div>
  );
}

export default App;