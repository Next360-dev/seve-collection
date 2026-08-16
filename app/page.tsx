import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Collection from "@/components/Collection";
import Products from "@/components/Products";
import Editorial from "@/components/Editorial";
import Journal from "@/components/Journal";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Header />

      <main>
        <Hero />
        <Intro />
        <Collection />
        <Products />
        <Editorial />
        <Journal />
        <Newsletter />
      </main>

      <Footer />
    </ScrollRevealProvider>
  );
}
