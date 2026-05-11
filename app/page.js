import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import TrendingPlants from '../components/TrendingPlants';
import TopSellingPlants from '../components/TopSellingPlants';
import Testimonials from '../components/Testimonials';
import O2Section from '../components/O2Section';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="space-y-16 pb-16">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <HeroBanner />
          <TrendingPlants />
          <TopSellingPlants />
          <Testimonials />
          <O2Section />
        </div>
      </main>
      <Footer />
    </div>
  );
}
