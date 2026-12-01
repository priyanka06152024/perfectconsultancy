
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./layouts/Header.jsx";
import Hero from "./components/Hero";
import About from "./components/About";
import Service from "./components/Service";
import Whyus from "./components/Whyus";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./layouts/Footer.jsx";

import ServiceDetails from "./pages/ServiceDetails.jsx";

function Home() {
  return (
    <section id="top" className="w-full overflow-x-clip">
      <Header />

      <main>
        <Hero />
        <About />
        <Service />
        <Whyus />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/services/:slug"
          element={<ServiceDetails />}
        />

        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
