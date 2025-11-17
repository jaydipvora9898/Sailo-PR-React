import "../../Home_Page/Offer/Offer.css";
import offericon_1 from "../../../assets/img/offericon-1.svg";
import offericon_2 from "../../../assets/img/offericon-2.svg";
import offericon_3 from "../../../assets/img/offericon-3.svg";
import offericon_4 from "../../../assets/img/offericon-4.svg";

const offerData = [
  {
    id: 1,
    title: "Power & Energy Sectors",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    offericon: offericon_1,
  },
  {
    id: 2,
    title: "Architectures & Design",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    offericon: offericon_2,
  },
  {
    id: 3,
    title: "Explore Tiling & Painiting",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    offericon: offericon_3,
  },
  {
    id: 4,
    title: "Power & Energy Sectors",
    desc: "Sagittis fringilla a scelerisque sitro consetetur nunc. Urna est eget pellentesque.",
    offericon: offericon_4,
  },
];

export default function WhatWeOffer() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-medium text-[#ff5e14] mb-2">
            What We Offer
          </h3>
          <h2 className="text-6xl font-semibold text-[#000b47]">
            Our Services
          </h2>
        </div>
        <div className="flex flex-wrap -mx-3">
          {offerData.map((offer) => (
            <div key={offer.id} className="offer-item w-full md:w-1/2 px-3 mb-6">
              <article className="bg-[#f1eeee] transition-shadow duration-300 flex items-center p-6 ">
                <div className="mr-6">
                  <div className="w-24 h-24 bg-[#ff5e14] rounded-md flex items-center justify-center shadow-md icon">
                    <img
                      src={offer.offericon}
                      alt="Orange Icon"
                      className="w-12 h-12"
                    />
                  </div>
                </div>

                <div className="flex-1">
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
        </div>
      </div>
    </section>
  );
}
