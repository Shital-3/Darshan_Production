import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import Home from './Sections/Home/Home';
import AboutSection from './Sections/About/AboutSection';
import Movies from './Sections/Movies/Movies';
import NataksSection from './Sections/NataksSection/NataksSection';
import VenturesSection from './Sections/VenturesSection/VenturesSection';
import   GetInTouch from "./Sections/Getintouch/Getintouch";
import Footer from './Sections/Footer/Footer';
import FounderSection from './Sections/FounderSection/FounderSection';

function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <HeroSection />
      </section>

      <section id="about">
        <Home />
      </section>

      <section id="movies">
        <Movies />
      </section>

      <section id="nataks">
        <NataksSection />
      </section>

      <section id="ventures">
        <VenturesSection />
      </section>

      <section id="Founder">
        <FounderSection />
      </section>



      <section id="GetInTouch">
        <GetInTouch />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </>
  );
}

export default App;