import history_img from "../../../assets/img/history.jpg";
import "./History.css";
const History = () => {
  return (
    <>
        <section className="py-24 bgImg">
          <div className="max-w-[1300px] mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
            <div>
              <h4 className="text-[#7c90f9] text-xl font-semibold mb-3">
                Our History
              </h4>
              <h1 className="text-5xl font-bold text-white leading-tight mb-6 max-w-[577px]">
                Company history, present and the future
              </h1>
              <p className="text-white text-xl leading-relaxed mb-6 max-w-[577px]">
                Tellus sed volutpat massa turpis justo blandit blandit nec.
                Viverra ante in urna sit posuere nunc ut. Tempus montes ut magna
                nisl quis turpis sed etiam.
              </p>
              <button className="text-[#ff5e14] px-[60px] py-4 text-lg font-semibold border border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white transition-colors duration-500">
                Discover More
              </button>
            </div>
            <div className="relative">
              <img
                src={history_img}
                alt="About main"
                className="rounded-lg shadow-lg w-full object-cover border-4 border-[#ff5e14]"
              />
            </div>
          </div>
        </section>
    </>
  );
};

export default History;
