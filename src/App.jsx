import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import Home from "./pages/Home.jsx";
import Stages from "./pages/Stages.jsx";
import Stage from "./pages/Stage.jsx";
import Day from "./pages/Day.jsx";
import Admissions from "./pages/Admissions.jsx";
import Contact from "./pages/Contact.jsx";
import { useLang } from "./hooks/useLang.jsx";

export default function App() {
  const { dir, t } = useLang();
  return (
    <div className="app" dir={dir}>
      <a className="skip" href="#main">{t.common.skip}</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stages" element={<Stages />} />
          <Route path="/stages/:slug" element={<Stage />} />
          <Route path="/day" element={<Day />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
