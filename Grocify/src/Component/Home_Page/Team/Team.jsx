import team_img1 from "../../../assets/img/team-1.jpg";
import team_img2 from "../../../assets/img/team-2.jpg";
import team_img3 from "../../../assets/img/team-3.jpg";
import team_img4 from "../../../assets/img/team-4.jpg";
const teamData = [
  {
    id: 1,
    name: "Robert Fox",
    position: "HR Leader",
    img: team_img1,
  },
  {
    id: 2,
    name: "Kristin Watson",
    position: "Human Recources",
    img: team_img2,
  },
  {
    id: 3,
    name: "Guy Hawkins",
    position: "Manager",
    img: team_img3,
  },
  {
    id: 4,
    name: "Albert Flores",
    position: "Department Head",
    img: team_img4,
  },
];
const Team = () => {
  return (
    <>
      <section className="py-12 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="mb-8">
            <h3 className="text-2xl font-medium text-[#233fd6] mb-2">
              Expert Team
            </h3>
            <h2 className="text-6xl font-semibold text-[#000b47]">
              Our Expert Team.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {teamData.map((product) => (
              <div key={product.id} className="group relative overflow-hidden">
                <img
                  alt={product.title}
                  src={product.img}
                  className="aspect-square w-full bg-gray-200 object-cover h-[415px] group-hover:scale-[1.1] transition-all duration-1000"
                />
                <div className="absolute inset-0 flex items-end justify-center bg-[linear-gradient(180deg,_rgba(30,46,62,0),_rgba(30,46,62,.29)_28.65%,_rgba(24,40,55,.78)_63.02%,_#101a25_97.92%)]">
                  <div className="text-center text-white bottom-0 left-0 pb-5">
                    <p className="text-2xl font-bold">{product.name}</p>
                    <p className="text-lg">{product.position}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
