const TextData = [
  {
    text: "Non saed velit dictum quam risus pharetra esta.",
  },
  {
    text: "Id risus pharetra est, at rhoncus, nec ullamcorper tincidunt.",
  },
  {
    text: "Hac nibh fermentum nisi, platea condimentum cursus.",
  },
  {
    text: "Massa volutpat odio facilisis purus sit elementum.",
  },
  {
    text: "Elit curabitur amet risus bibendum",
  },
];
import { TiTick } from "react-icons/ti";
const CustomFabrication = () => {
  return (
    <>
      <section className="bg-white">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 px-[120px] items-center gap-12">
          <div className="FabSection">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Our Strategies
            </h1>
            <p className="text-[#687693] text-[19.5px] leading-relaxed mb-6">
              Massa volutpat odio facilisis purus sit elementum. Non, sed velit
              dictum quam. Id risus pharetra est, at rhoncus, nec ullamcorper
              tincidunt. Id aliquet duis sollicitudin diam.
            </p>
            <ul>
              {TextData.map((item, index) => (
                <li
                  className="flex items-center py-2 text-lg"
                  key={index}
                >
                  <span className="text-[#000b47] w-7 h-7 bg-[#ff5e141a] rounded-full me-2">
                    <TiTick className="text-[#ff5e14] w-5 h-5 m-1 text-lg" />
                  </span>
                  <span className="text-[#687393] text-[18px] leading-relaxed">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[rgba(255,94,20,.1)] p-[45px] rounded-3xl text-center  ">
            <span className="text-[22px] leading-[45px] text-[#000B47]">
              "Amazing looking theme and instantly turns your application into a
              great looking one. Really shows that pro_ fessionals built this
              theme up. Very happy with the way the theme looks ."
            </span>
            <br />
            <span className="text-[22px] leading-[45px] text-[#687693]">
              Robert -{" "}
            </span>
            <span className="text-[22px] leading-[45px] text-[#ff5e14]">
              Yellow Theme
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomFabrication;
