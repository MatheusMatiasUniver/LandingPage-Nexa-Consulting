import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Benefits from './components/Benefits';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import SocialProof from './components/SocialProof';
import About from './components/About';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Clients />
        <Benefits />
        <Services />
        <HowItWorks />
        <SocialProof />
        <About />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
