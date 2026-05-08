import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import StationeryGallery from "./components/StationeryGallery";
import WhyUs from "./components/WhyUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full">
        <Hero />
        <About />
        <Products />
        <StationeryGallery />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
