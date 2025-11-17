import team_img1 from "../../../assets/img/team-5.jpg";
import team_img2 from "../../../assets/img/team-6.jpg";
import team_img3 from "../../../assets/img/team-7.jpg";
import team_img4 from "../../../assets/img/team-8.jpg";
const team2Data = [
  {
    id: 1,
    name: "Custom Fabrication",
    img: team_img1,
  },
  {
    id: 2,
    name: "Manufacturing Plan",
    img: team_img2,
  },
  {
    id: 3,
    name: "Guy Hawkins",
    img: team_img3,
  },
  {
    id: 4,
    name: "Albert Flores",
    img: team_img4,
  },
];
const Team = () => {
  return (
    <>
      <section className="py-12 bg-white">
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-0">
            {team2Data.map((product) => (
              <div key={product.id} className="group relative overflow-hidden">
                <img
                  alt={product.name}
                  src={product.img}
                  className="aspect-square w-full bg-gray-200 object-cover h-[525px] transition-transform duration-300 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex h-full items-end p-8 bg-gradient-to-b from-transparent via-black/40 to-black/80">
                    <div className="text-white">
                      <a href='#' className="text-3xl sm:text-4xl font-semibold">{product.name}</a>
                      <p className="mt-2 text-base sm:text-lg text-white/90">Quis id at rhoncus consequat. Aliquam in. Velit phasellus augue tristique integer arcu. Elit sed vestibulum tristique suspendisse ut sit</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </section>
    </>
  )
}

export default Team