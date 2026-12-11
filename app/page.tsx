import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Turnkey from "@/components/Turnkey";
import GallerySection from "@/components/GallerySection";
import WhyUs from "@/components/WhyUs";
import Commitment from "@/components/Commitment";
import PricingPopup from "@/components/PricingPopup";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
// import EnquireButton from "@/components/EnquireButton";
import StructuredData from "@/components/StructuredData";
// import Videos from "@/components/Videos";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Preloader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Turnkey />
        <WhyUs />
        <GallerySection />
        {/* <Videos /> */}
        <Commitment />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      {/* <EnquireButton /> */}
      <PricingPopup />
    </>
  );
}
