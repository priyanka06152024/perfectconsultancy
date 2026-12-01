
import "../App.css";

import Hero from "../components/Hero";
import About from "../components/About";
import Service from "../components/Service";
import Whyus from "../components/Whyus";
import Testimonials from "../components/Testimonials.jsx";
import Contact from "../components/Contact.jsx";

function Home() {
  return (
    <section id="top" className="w-full overflow-x-clip">
      <main>
        <Hero />
        <About />
        <Service />
        <Whyus />
        <Testimonials />
        <Contact />
      </main>
    </section>
  );
}

export default Home;
