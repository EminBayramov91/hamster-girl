import { Header } from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { FeaturedSection } from "@/components/FeaturedSection/FeaturedSection";

export default function Home() {
  return (
      <>
        <Header />

        <main>
          <Hero />
          <FeaturedSection />
        </main>
        <Footer />
      </>
  );
}
