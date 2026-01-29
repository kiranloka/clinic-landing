import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Doctors } from "./components/Doctors";
import { PromoSections } from "./components/PromoSections";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <PromoSections />
      <Doctors />
      <Footer />
    </main>
  );
}
