import about_img from "../../../assets/img/ab-1.jpg";
import signature from "../../../assets/img/about-signeture.png";

function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1300px] mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        <div>
          <img
            src={about_img}
            alt="About main"
            className="rounded-lg shadow-lg w-full object-cover"
          />
        </div>
        <div>
          <h4 className="text-[#233fd6] text-xl font-semibold mb-3">
            About Company
          </h4>
          <h1 className="text-5xl font-bold text-[#000B47] leading-tight mb-6">
            We Are Solving All of Your Business Problem
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Our industry's business policy encompasses the strategies,
            guidelines, and practices that technology companies use to achieve
            their goals and objectives. The policies may vary depending on the
            company's size, market position, and competitive landscape. Commodo
            erat amet vitae consectetur consectetur feugiat.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            Tellus viverra eu risus ut ipsum magna sed odio elit. Sed sem purus
            tincidunt condimentum amet condimentum massa. Nunc vel nascetur id
            cras.
          </p>

          {/* Two names side by side */}
          <div className="flex items-center gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#000B47]">
                Savannah Nguyen
              </h3>
              <p className="text-gray-500">CEO & Founder of Manit</p>
            </div>

            {/* Signature image */}
            <img
              src={signature}
              alt="Signature"
              className="w-[250px] ms-[100px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
