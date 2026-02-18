
import Footer from "./Components/Footer/Footer"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyNavbar from "./Components/Navbar/MyNavbar";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Vendors from "./Pages/Vendors";
import Contact from "./Pages/Contact";
import Apply from "./Pages/Apply";

function App() {

  return (
    <>
    <BrowserRouter>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/apply" element={<Apply />} />
      </Routes>
    </BrowserRouter>
      {/* <Header /> */}
      
     <Footer />
      </>
  )
}

export default App
