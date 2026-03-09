import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchNewsEvent } from "../../services/newsEventServices";
import { Link } from "react-router-dom";

const NewsAndEventSection = () => {
  const [pageNumber, setPageNumber] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["NewsEvents", pageNumber],
    queryFn: () => fetchNewsEvent(pageNumber),
    keepPreviousData: true,
  });

  if (isError) {
    return (
      <div className="py-10 text-center text-red-500">
        Failed to load news and events.
      </div>
    );
  }

  const results = data?.results || [];

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 padding-xy">
      {isLoading
        ? Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden animate-pulse bg-slate-400 rounded-3xl"
          >
            <div className="w-full h-[350px] bg-gray-300" />
            <div className="h-6 mx-4 mt-3 bg-gray-300 rounded"></div>
          </div>
        ))
        : results.map(({ title, url, image, imageAlt }, index) => (
          <div key={index} className="overflow-hidden rounded-3xl">
            <img
              src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-[350px] object-cover"
            />
            <h2 className="py-3 md:text-2xl font-light hover:text-[#fda92f] duration-200 ease-linear Noto">
              <Link to={url}>{title}</Link>
            </h2>
          </div>
        ))}
    </div>
  );
};

export default NewsAndEventSection;
