import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Challenges from "@/components/sections/Challenges";
import Cta from "@/components/sections/Cta";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bright-snow">
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Stats />
        <Challenges />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
