import { Link } from 'react-router-dom';
import breadcrumbBg from '../../assets/img/other-page-hero-img.jpg';



const Hero = (props) => {
    const { title, breadcrumb } = props;
  const heroStyle = {
    backgroundImage: `url(${breadcrumbBg})`,
  };

  return (
    <section id="hero" className="relative z-10 min-h-[400px] bg-cover bg-center w-full py-40 bgoverlay" style={heroStyle}>
      <div className="mx-auto">
        <div className="w-full">
          <div className="hero-content text-center relative z-10">
            <h1 className="text-white text-6xl font-medium mb-4">{title}</h1>
            <Link to="/" className="text-white text-2xl font-normal inline-block mr-2 no-underline hover:text-[#ff5e14] transition-colors duration-300 ease-in-out">
              Home /
            </Link>
            <i className="fa-slab-press fa-regular fa-angle-right text-white text-lg font-normal inline-block no-underline"></i>
            <p className="text-white text-lg font-normal inline-block mr-2 no-underline">{breadcrumb}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
