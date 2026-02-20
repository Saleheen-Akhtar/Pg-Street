import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustIndicators from '../components/TrustIndicators';
import DishGrid from '../components/DishGrid';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustIndicators />
        <DishGrid />
      </main>
      <Footer />
    </div>
  );
}
