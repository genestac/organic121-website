import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import Reach from "@/components/Reach";
import EnquirySection from "@/components/EnquirySection";
import Footer from "@/components/Footer";
import PageAnimations from "@/components/PageAnimations";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Solutions />
        <Process />
        <Reach />
        <EnquirySection />
      </main>
      <Footer />
      <PageAnimations />
    </>
  );
}
