import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { fetchBlogBySearch } from "../../services/blogServices";
import { Pagination } from "../../components/common/pagination/Pagination";
import BlogCardSekeleton from "../../components/common/skeleton/BlogCardSekeleton";
import { Search } from "../../components/common/buttons/Search";

export const BlogSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [query, setQuery] = useState("");
  const [totalPages, setTotalPages] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    setQuery(data.searchQuery);
    setPageNumber(1); // Reset to first page on new search
    reset();
  };

  const { isLoading, isError, data } = useQuery({
    queryKey: ["blogs", pageNumber, query],
    queryFn: () => fetchBlogBySearch(query, pageNumber),
    keepPreviousData: true,
  });

  useEffect(() => {
    if (data?.data?.totalPages) {
      setTotalPages(data.data.totalPages);
    }
  }, [data]);

  if (isError) {
    return (
      <div className="py-10 text-center text-red-500">
        Error loading blogs.
      </div>
    );
  }

  const results = data?.data?.results || [];

  return (
    <div className="padding-xy">
      <Search handleSubmit={handleSubmit} register={register} onSubmit={onSubmit} />

      <div className="grid content-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-12 lg:px-14 md:pt-20">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => <BlogCardSekeleton key={index} />)
          : results.length > 0
            ? results.map(({ title, image, imageAlt, url }, index) => (
              <div
                key={index}
                className="relative overflow-hidden transition-all duration-300 cursor-pointer group rounded-2xl"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                  alt={imageAlt}
                  loading="lazy"
                  className="w-full h-[350px] object-cover rounded-2xl group-hover:scale-110 transition-all duration-300 ease-linear"
                />

                <Link to={`/blogs/${url}`}>
                  <div className="absolute inset-x-0 bottom-0 px-7 flex flex-col justify-end py-10 h-[70%] bg-gradient-to-t from-[#000000] to-transparent gap-2 rounded-2xl">
                    <h3
                      className={`font-normal text-lg md:text-xl transition-colors duration-200 ease-in-out ${hoveredIndex === index ? "text-secondary" : "text-white"
                        }`}
                    >
                      {title}
                    </h3>
                  </div>
                </Link>
              </div>
            ))
            : (
              <p className="w-full text-center col-span-full">Not Found</p>
            )}
      </div>

      <Pagination pageNumber={pageNumber} setPageNumber={setPageNumber} totalPages={totalPages} />
    </div>
  );
};
