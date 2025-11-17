import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './offer.css'
import offer_img1 from "../../../assets/img/offer-1.jpg";
import offer_img2 from "../../../assets/img/offer-2.jpg";
import offer_img3 from "../../../assets/img/offer-3.jpg";
import offer_img4 from "../../../assets/img/offer-4.jpg";

import offericon_1 from "../../../assets/img/offericon-1.svg"
import offericon_2 from "../../../assets/img/offericon-2.svg"
import offericon_3 from "../../../assets/img/offericon-3.svg"
import offericon_4 from "../../../assets/img/offericon-4.svg"



const offerData = [
  {
    id: 1,
    title: "Power & Energy Sectors",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    img: offer_img1,
    offericon: offericon_1,
  },
  {
    id: 2,
    title: "Architectures & Design",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    img: offer_img2,
    offericon: offericon_2,
  },
  {
    id: 3,
    title: "Explore Tiling & Painiting",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    img: offer_img3,
    offericon: offericon_3, 
  },
  {
    id: 4,
    title: "Petroleum Production",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    img: offer_img4,
    offericon: offericon_4,
  },
  {
    id: 5,
    title: "Petroleum Production",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    img: offer_img2,
    offericon: offericon_2,
  },
];

export default function OfferSlider() {
  const slideIntervalMs = 800;

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: slideIntervalMs,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="mb-8">
          <h3 className="text-2xl font-medium text-[#233fd6] mb-2">
            What We Offer
          </h3>
          <h2 className="text-6xl font-semibold text-[#000b47]">
            Our Services
          </h2>
        </div>

        <Slider {...settings}>
          {offerData.map((offer) => (
            <div key={offer.id} className="px-3 offer-item">
              <article className="offer-card bg-white shadow-sm transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={offer.img}
                    alt={offer.title}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 ">
                    <span className="text-5xl inline-block md:text-6xl font-bold tracking-tight offerNumber">
                      {offer.id}
                    </span>
                  </div>

                  {/* Orange square icon overlapping bottom-left */}
                  <div className="absolute -bottom-6 left-5 icon">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-[#ff5e14] rounded-md flex items-center justify-center shadow-md">
                        <img src={offer.offericon} alt="Orange Icon" className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                  </div>
                </div>

                {/* CARD CONTENT (padding top to allow the orange icon overlap) */}
                <div className="offer-content px-6 pt-10 pb-6">
                  <a
                    href="#"
                    className="text-2xl md:text-2xl font-semibold text-[#000] inline-block mb-3 hover:text-[#ff5e14] transition-colors duration-300"
                  >
                    {offer.title}
                  </a>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {offer.desc}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
