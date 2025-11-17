import CustomFabricationImg from "../../../assets/img/P_S_img-1.jpg";
const Data = [
  {
    title: "Location:",
    value: "7 Lake Street,London",
  },
  {
    title: "Client:",
    value: "wpOceans",
  },
  {
    title: "Consult :",
    value: "Harry Johnson",
  },
  {
    title: "Project Type:",
    value: "Investment planning",
  },
  {
    title: "Duration :",
    value: "6 Month",
  },
  {
    title: "Completion :",
    value: "15 Dec 2024",
  },
  {
    title: "Share :",
    value: "Consulting, Business",
  },
];

const CustomFabrication = () => {
  return (
    <>
      <section className="pt-24 bg-white">
        <div className="max-w-[1300px] mx-auto flex px-[120px] items-center gap-12">
          <div className="FabSection w-[60%]">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Custom Fabrication
            </h1>
            <p className="text-[#687693] text-[19.5px] leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Metus dis
              posuere amet tincidunt commodo, velit. Ipsum, hac nibh fermentum
              nisi, platea condimentum cursus velit dui. Massa volutpat odio
              facilisis purus sit elementum. Non, sed velit dictum quam. Id
              risus pharetra est, at rhoncus, nec ullamcorper tincidunt. Id
              aliquet duis sollicitudin diam, elit sit. Et nisi in libero
              facilisis sed est. Elit curabitur amet risus bibendum. Posuere et
              eget orci, tempor enim.
            </p>
            <p className="text-[#687693] text-[19.5px] leading-relaxed mb-6">
              Hac nibh fermentum nisi, platea condimentum cursus velit dui.
              Massa volutpat odio facilisis purus sit elementum. Non, sed velit
              dictum quam. Id risus pharetra est, at rhoncus, nec ullamcorper
              tincidunt. Id aliquet duis sollicitudin diam, elit sit Et nisi in
              libero facilisis sed est. Elit curabitur amet risus bibendum.
              Posuere et eget orci. sed velit dictum quam. Id risus pharetra est
            </p>
          </div>

          <div className="shadow-[0_2px_10px_#0e1d2c26] py-[50px] px-[30px] w-[40%]">
            <ul>
              {Data.map((item, index) => (
                <li
                  className="flex justify-between items-center py-2 text-lg"
                  key={index}
                >
                  <span className="text-[#000b47] font-semibold text-[19.5px]">
                    {item.title}
                  </span>
                  <span className="text-[#687393] text-[19.5px] leading-relaxed">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-[1300px] mx-auto my-[40px] px-[120px]">
          <img src={CustomFabricationImg} alt="" className="w-full h-full object-cover"/>
        </div>

      </section>
    </>
  );
};

export default CustomFabrication;
