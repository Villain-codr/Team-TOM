import About from "./components/About";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import "./activity1.css";

export default function Activity1() {
  return (
    <div className="activity1-wrapper">
      <Navbar />
      <Hero />
      <About />
      <Footer />
    </div>
  );
}
