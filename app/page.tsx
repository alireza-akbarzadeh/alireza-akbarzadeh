import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import CaseStudy from "@/components/CaseStudy";
import EngineeringLab from "@/components/engineering-lab/EngineeringLab";
import Experience from "@/components/Experience";
import SelectedWork from "@/components/SelectedWork";

const Home = () => (
  <>
    <Nav />
    <main id="main" className="page-gutters mx-auto max-w-6xl">
      <Hero />
      <About />
      <SelectedWork />
      <EngineeringLab />
      <CaseStudy />
      <Experience />
      <Stack />
      <Contact />
      <Footer />
    </main>
  </>
);

export default Home;
