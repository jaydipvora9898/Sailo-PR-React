import { Link } from "react-router-dom";
import error404Img from "../../../assets/img/404_Erroe.png";
import Hero from './../../Hero/Hero';

const Error404 = () => {
  return (
    <>
      <Hero title="404" breadcrumb="404" />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center px-4">
          <div className="mb-8">
            <img src={error404Img} alt="404" className="mx-auto mb-4" />
            <h2 className="text-4xl font-semibold text-gray-800 mt-12 mb-5">
              Oops! Page Not Found!
            </h2>
            <p className="text-gray-600 text-lg max-w-5xl mx-auto">
              We’re sorry but we can’t seem to find the page you requested. This
              might be because you have typed the web address incorrectly.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block bg-[#EA4A00] text-white px-8 py-4 hover:bg-[#D84300] font-medium"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Error404;
