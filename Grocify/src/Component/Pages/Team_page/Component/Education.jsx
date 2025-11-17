const data = [
  {
    value:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.",
  },
  {
    value: "If you are going to use a passage of Lorem Ipsum.",
  },
  {
    value: "Very popular during the Renaissance.",
  },
  {
    value: "Many desktop publishing packages and web page editors now.",
  },
];

const Education = () => {
  return (
    <>
      <section className="py-24 bg-white">
        <div className="max-w-[1300px] mx-auto px-[120px] items-center gap-12">
          <div className="FabSection">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Personal Experience
            </h1>
            <p className="text-[#687693] text-[17px] leading-relaxed">
              The purpose of lorem ipsum is to create a natural looking block
              oftext (sentence, paragraph, page, etc.) that doesn't distract
              from thelayout. A practice not without controversy, laying out
              pages withmeaningless filler text can be very useful when the
              focus is meantto be on design, not content.There are many
              variations of passages of Lorem Ipsum available.
            </p>
            <p className="text-[#687693] text-[17px] pt-7 pb-12 leading-relaxed">
              But the majority have suffered alteration in some form, by
              injected humour, or randomised words which don’t look even
              slightly believable. If you are going to use a passage of Lorem
              Ipsum, you need to be sure there isn’t anything embarrassing
              hidden in the middle of text generators on the Internet tend to
              repeat.
            </p>
          </div>

          <div className="FabSection mb-12">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Education
            </h1>
            <ul className="list-disc list-inside ">
              {data.map((item, index) => (
                <li
                  className="text-[#FF5E14] text-[15px] max-w-[557px] leading-relaxed mb-4"
                  key={index}
                >
                  <span className="text-[#687693]">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="FabSection">
            <h1 className="text-4xl font-semibold text-[#000B47] leading-tight mb-6">
              Personal Experience
            </h1>
            <p className="text-[#687693] text-[17px] leading-relaxed">
              French(fluent), English (fluent), Greek , chinese.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Education;
