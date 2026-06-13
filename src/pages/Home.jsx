import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import FlightSearch from '../components/FlightSearch/FlightSearch';
import StatsSection from '../components/StatsSection/StatsSection';
import Destinations from '../components/Destinations/Destinations';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FlightSearch />
        <StatsSection />
        <Destinations />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
