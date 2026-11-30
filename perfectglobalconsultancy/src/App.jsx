import Header from "./layouts/Header.jsx";
import Hero from "./components/Hero";
import About from "./components/About";
import Service from "./components/Service";
import Whyus from "./components/Whyus";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./layouts/Footer.jsx";

function App() {
  return (
    <section className="w-screen">
      <Header />
      <Hero/>
      <About />
      <Service/>
      <Whyus />
      <Testimonials/>
      <Contact />
      <Footer />
    
    </section>  )
}

export default App;