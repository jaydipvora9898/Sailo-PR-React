import Home from "./Component/Home_Page/Home";
import About_Page from "./Component/About_page/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Services2 from "./Component/Services_page/Services_Style-2/Services-style-2";
import Services3 from "./Component/Services_page/Services_Style-3/Services-style-3";
import Services from "./Component/Services_page/Services";
import Project from "./Component/Project_Page/Project";
import Project_Single from "./Component/Project_Page/Project_Single";
import Team from "./Component/Pages/Team_page/Team";
import Team_Single from "./Component/Pages/Team_page/Team_Single";
import Shop from "./Component/Pages/Shop_Page/Shop";
import Cart from "./Component/Pages/Cart_Page/Cart";
import Checkout from "./Component/Pages/Chackout_Page/Checkout";
import PricingPlan from "./Component/Pages/Pricing_Page/Pricing";
import Error404 from "./Component/Pages/404-error_Page/Error404";
import Contact from "./Component/Contact_page/Contact";
import Navbar from "./Component/Home_Page/Navbar/Navbar";
import Footer from "./Component/Home_Page/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About_Page />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services_page/services_style-1" element={<Services />} />
        <Route path="/services_page/services_style-2" element={<Services2 />} />
        <Route path="/services_page/services_style-3" element={<Services3 />} />
        <Route path="/project" element={<Project />} />
        <Route path="/project_single" element={<Project_Single />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team_single" element={<Team_Single />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/pricing" element={<PricingPlan />} />
        <Route path="/*" element={<Error404 />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
