import image1 from "../../../assets/img/blog-1.jpg";
import image2 from "../../../assets/img/blog-2.jpg";
import image3 from "../../../assets/img/blog-3.jpg";
const POSTS = [
  {
    id: 1,
    img: image1,
    category: "Oil Factory",
    date: "01-05-2024",
    author: "Manik Doe",
    title: "Why Industry Are A Juicy Target For Cyberattack.",
  },
  {
    id: 2,
    img: image2,
    category: "Company",
    date: "01-05-2024",
    author: "Linda Johns",
    title: "Exploring The Wild Side in an Industrial Jungle.",
    excerpt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio corporis, libero,",
    readTime: "6 min read",
  },
  {
    id: 3,
    img: image3,
    category: "Company",
    date: "01-05-2024",
    author: "Manik Doe",
    title: "EIndustrial Profits Grow Faster.",
    excerpt:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio corporis, libero,",
    readTime: "3 min read",
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="mb-8">
          <h3 className="text-2xl font-medium text-[#233fd6] mb-2">
            Blog
          </h3>
          <h2 className="text-6xl font-semibold text-[#000b47]">
            News & Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative">
                <a href="/blog" className="block overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-56 object-cover transform transition-transform duration-500 hover:scale-105"
                  />
                </a>

                <div className="absolute left-[19%] bottom-[-16px] bg-[#ff5e14] text-white text-sm font-semibold px-4 py-2 rounded shadow-lg flex items-center gap-4">
                  <span>{post.date}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="ml-1">By: {post.author}</span>
                </div>
              </div>

              <div className="p-6">
                <a href="/blog" className="no-underline">
                  <h2 className="text-3xl font-semibold text-[#000b47] mb-4 hover:text-[#ff5e14] transition-colors duration-300"> 
                    {post.title}
                  </h2>
                </a>

                <p className="text-[#1a1729] mb-6 leading-8 text-lg">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Distinctio corporis, libero,
                </p>

                <div className="flex items-center justify-between">
                  <a
                    href="/blog"
                    className="inline-flex items-center text-2xl text-[#000b47] font-semibold hover:text-[#ff5e14] transition-all duration-300"
                  >
                    Read More
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                      strokeWidth="3"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 6"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
