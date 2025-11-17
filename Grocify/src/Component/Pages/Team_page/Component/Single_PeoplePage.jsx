import people_img from '../../../../assets/img/s1.jpg'
const Data = [
  {
    title: "Position:",
    value: "President miata",
  },
  {
    title: "Planner Service:",
    value: "Senior Engineer",
  },
  {
    title: "Experience :",
    value: "12 Years",
  },
  {
    title: "Address:",
    value: "Millington, Ave, TN 38053",
  },
  {
    title: "Phone :",
    value: "+00 568 746 987",
  },
  {
    title: "Email :",
    value: "youremail@gmail.com",
  },
  {
    title: "Fax :",
    value: "568 746 987",
  },
];
const Single_PeoplePage = () => {
  return (
    <>
      <section className="pt-24 bg-white">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 px-[120px] items-center gap-12">
          <div className="shadow-[0_2px_10px_#0e1d2c26] p-[25px] ">
            <img src={people_img} alt="" />
          </div>

          <div className="shadow-[0_2px_10px_#0e1d2c26] py-[58px] px-[50px]">
            <ul>
                <h1 className='text-4xl font-semibold text-[#1d2327] mb-6 text-center bg-[#eeeeee] py-[20px]'>Robert Fox</h1>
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
        
      </section>
    </>
  );
};

export default Single_PeoplePage;
