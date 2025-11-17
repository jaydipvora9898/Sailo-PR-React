import Hero from "../Hero/Hero";

const Contact = () => {
  const contactItems = [
    { title: "Address", lines: ["7 Green Lake Street Crawfordsville,", "IN 47933"], icon: "location" },
    { title: "Email Us", lines: ["sailo@gmail.com", "hellyou@gmail.com"], icon: "email" },
    { title: "Call Now", lines: ["+1 800 123 456 789", "+1 800 123 654 987"], icon: "phone" },
  ];
  const renderIcon = (type) => {
    switch (type) {
      case "location":
        return (<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>);
      case "email":
        return (<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M20 4H4a2 2 0 0 0-2 2v.35l10 6.15 10-6.15V6a2 2 0 0 0-2-2zm0 4.7-8.6 5.29a1 1 0 0 1-1.08 0L2 8.7V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.7z" fill="currentColor"/></svg>);
      case "phone":
        return (<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C10.4 22 2 13.6 2 3.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" fill="currentColor"/></svg>);
      default:
        return null;
    }
  };
  return (
    <>
      <Hero title="Contact Us" breadcrumb="Contact" />
      <section className="bg-white py-16">
        <div className="max-w-[1300px] mx-auto px-[80px] grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactItems.map((item) => (
            <div key={item.title} className="bg-white rounded-xl shadow-xl border border-gray-100 px-8 py-12 text-center">
              <div className="mx-auto w-20 h-20 rounded-full bg-[#ff5e141a] text-[#ff5e14] text-3xl grid place-items-center">
                {renderIcon(item.icon)}
              </div>
              <h3 className="text-3xl font-semibold text-[#000b47] my-6">{item.title}</h3>
              <p className="text-gray-600 text-lg mt-2">{item.lines[0]}<br/>{item.lines[1]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Contact;