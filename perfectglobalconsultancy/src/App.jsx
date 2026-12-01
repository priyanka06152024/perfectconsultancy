import "./App.css";
import { Routes, Route } from "react-router-dom";

import Header from "./layouts/Header.jsx";
import Footer from "./layouts/Footer.jsx";

import Home from "./pages/Home.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import ServiceDetails from "./pages/ServiceDetails.jsx";

function App() {
  return (
    <div className="w-full min-h-screen overflow-x-clip">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;