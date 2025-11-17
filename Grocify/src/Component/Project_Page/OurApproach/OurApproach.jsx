import approach_img_1 from "../../../assets/img/P_S_img-2.jpg";
import approach_img_2 from "../../../assets/img/P_S_img-3.jpg";
import { TiTick } from "react-icons/ti";
const GoalsData = [
  {
    value: "Non saed velit dictum quam risus pharetra esta.",
  },
  {
    value: "Id risus pharetra est, at rhoncus, nec ullamcorper tincidunt.",
  },
  {
    value: "Hac nibh fermentum nisi, platea condimentum cursus.",
  },
  {
    value: "Massa volutpat odio facilisis purus sit elementum.",
  },
];
const ResultsData = [
  {
    value: "Mauris dignissim blandit cursus imperdiet accumsan lorem.",
  },
  {
    value: "Nam id in non sed cras purus nunc et.",
  },
  {
    value: "Mauris orci, cursus nisl odio est adipiscing gravida magna eget.",
  },
  {
    value: "Quis mauris vel felis convallis nulla dignissim.",
  },
];
const OurApproach = () => {
  return (
    <>
      <section className="py-24 bg-white">
        <div className="max-w-[1300px] mx-auto flex px-[120px] items-center gap-12">
          <div className="FabSection">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Our approach
            </h1>
            <p className="text-[#687693] text-[19.5px] leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat
              suspendisse aenean tellus augue morbi risus. Sit morbi vitae morbi
              sed urna sed purus. Orci facilisi eros sed pellentesque. Risus id
              sed tortor sed scelerisque. Vestibulum elit elementum, magna id
              viverra non, velit. Pretium, eros, porttitor fusce auctor vitae
              id. Phasellus scelerisque nibh eleifend vel enim mauris purus.
              Rutrum vel sem adipiscing nisi vulputate molestie scelerisque
              molestie ultrices. Eu, fusce vulputate diam interdum morbi ac a.
            </p>
          </div>
        </div>
        <div className="max-w-[1300px] grid grid-cols-2 gap-6 mx-auto my-[40px] px-[120px]">
          <div>
            <img src={approach_img_1} alt="" className="w-full object-cover" />
          </div>
          <div className="">
            <img src={approach_img_2} alt="" className="w-full object-cover" />
          </div>
        </div>
        <div className="max-w-[1300px] mx-auto px-[120px] items-center gap-12">
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
                Resieved goals
              </h1>
              <ul>
                {GoalsData.map((item, index) => (
                  <li className="flex items-center py-2 text-lg" key={index}>
                    <span className="text-[#000b47] w-7 h-7 bg-[#ff5e141a] rounded-full me-2">
                      <TiTick className="text-[#ff5e14] w-5 h-5 m-1 text-lg" />
                    </span>
                    <span className="text-[#687393] text-[16px] leading-relaxed">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
                Results
              </h1>
              <ul>
                {ResultsData.map((item, index) => (
                  <li className="flex items-center py-2 text-lg" key={index}>
                    <span className="text-[#000b47] w-7 h-7 bg-[#ff5e141a] rounded-full me-2">
                      <TiTick className="text-[#ff5e14] w-5 h-5 m-1 text-lg" />
                    </span>
                    <span className="text-[#687393] text-[16px] leading-relaxed">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurApproach;
