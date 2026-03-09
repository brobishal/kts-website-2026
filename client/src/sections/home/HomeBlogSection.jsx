import { MdArrowRightAlt } from "react-icons/md";
import { Link } from "react-router-dom";
import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import { useQuery } from "@tanstack/react-query";
import { fetchBlog } from "../../services/blogServices";

const HomeBlogSection = () => {
  const { data, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: () => fetchBlog(1),
  });

  const blogs = data?.data?.results ?? [];

  return (
    <section className="w-full px-10 py-20 bg-white md:py-28 lg:px-20">
      {/* Header */}
      <div className="flex flex-col items-center justify-between w-full md:flex-row">
        <h2 className="text-3xl font-bold text-black uppercase md:text-5xl">
          Blogs and News
        </h2>
        <p className="py-3 text-base font-light leading-7 md:text-lg opacity-70">
          Stay updated with the latest news and insights from our community.
        </p>
      </div>

      {/* Loading / Error States */}
      {isError && <p className="mt-10 text-center text-red-500">Failed to load blogs.</p>}

      {/* Blog List */}
      <div className="grid grid-cols-1 gap-12 pt-12 md:grid-cols-2">
        {blogs.map(({ title, image, url }, index) => (
          <FadeUpAnimation delay={index * 150} key={url}>
            <article className="flex flex-col gap-3">
              <img
                src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-full h-[350px] md:h-[400px] object-cover rounded-3xl"
              />
              <h3 className="text-xl font-normal text-primary md:text-2xl">
                <Link
                  to={`blogs/${url}`}
                  className="hover:text-[#fda92f] transition-colors duration-300"
                >
                  {title}
                </Link>
              </h3>
            </article>
          </FadeUpAnimation>
        ))}
      </div>

      {/* See More Button */}
      <div className="flex justify-center mt-10">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-3 px-3 py-1 mt-10 text-base font-medium uppercase transition-all duration-300 border-2 border-white rounded-lg cursor-pointer text-secondary hover:text-[#fda92f] hover:border-[#fda92f]"
        >
          See More
          <MdArrowRightAlt className="text-3xl" />
        </Link>
      </div>
    </section>
  );
};

export default HomeBlogSection;

