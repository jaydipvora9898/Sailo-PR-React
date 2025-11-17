const pricingData = [
  {
    plan: "PREMIUM",
    price: "$250",
    duration: "/MONTHLY",
  },
  {
    plan: "GOLD PACKAGE",
    price: "$350",
    duration: "/MONTHLY",
  },
  {
    plan: "BASIC PACKAGE",
    price: "$400",
    duration: "/MONTHLY",
  },
];
const Pricing = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-[#ff5e14]">Pricing</h2>
          <h1 className="mt-4 text-6xl text-[#000b47] font-semibold">
            Our Awesome Packages
          </h1>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pricingData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition duration-300"
            >
              <div className="text-center">
                <h3 className="text-2xl text-[#1a1729] mb-3">{item.plan}</h3>
                <span className="text-5xl font-semibold text-[#233fd6]">
                  {item.price}
                </span>
                <span className="text-xl font-medium text-[#233FD6]">
                  {item.duration}
                </span>
              </div>
              <hr className="border-gray-300 my-6" />
              <ul className="mb-8 space-y-4 text-[#545454] text-center">
                <li>
                  <span>Blandit massa enim nec</span>
                </li>
                <li>
                  <span>Orci dapibus ultrices in</span>
                </li>

                <li>
                  <span>Elementum nisi eleifend</span>
                </li>
                <li>
                  <span>Sed turpis tincidunt id</span>
                </li>
                <li>
                  <span>Amet consectetur</span>
                </li>
                <li>
                  <span>Gravida neque convallis</span>
                </li>
              </ul>
              <a
                href="#"
                className="block w-[60%] mx-auto py-4 px-6 text-center text-white font-medium bg-[#ff5e14]"
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
