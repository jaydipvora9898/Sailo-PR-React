import About from './../Home_Page/About/About';
import OfferSlider from './../Home_Page/Offer/Offer';
import Pricing from './../Home_Page/Pricing/Pricing';
import BlogSection from '../Home_Page/Blog/Blog';
import Hero from './../Hero/Hero';

const About_Page = () => {
  return (
    <>
      <Hero title="About Us" breadcrumb="About" />
      <About />
      <OfferSlider />
      <Pricing />
      <BlogSection />
    </>
  );
};

export default About_Page;