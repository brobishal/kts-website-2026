import { lazy, Suspense } from "react";
import Hero from "../components/common/hero-section/Hero";
const BlogContentSection = lazy(() =>
  import("../sections/single-blog/BlogContentSection")
);
// import BlogContentSection from "../sections/single-blog/BlogContentSection";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchSingleBlog } from "../services/blogServices";
import { useMeta } from "../hooks/useMeta";

const SingleBlogPage = () => {
  const { url } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["singleBlog"],
    queryFn: async () => await fetchSingleBlog(url),
  });


  useMeta({
    title: data?.blog?.title,
    description: data?.blog?.metaDescription,
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/blogs/${data?.blog?.url}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/blogs/${data?.blog?.url}`
    }`,
    ogTitle: data?.blog?.title,
    ogDescription: data?.blog?.metaDescription,
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/blogs/${data?.blog?.url}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/blogs/${data?.blog?.url}`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${data?.blog?.image}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${data?.blog?.image}`
    }`,
  });

  const BlogHeroData = {
    img: `${import.meta.env.VITE_IMAGE_URL}/${data?.blog?.image}`,
    title: data?.blog?.title,
    date: new Date().toDateString(data?.blog?.createdAt),

    // description: data?.blog?.metaDescription,
  };

  return (
    <div>
      <Hero HeroData={BlogHeroData} />
      <BlogContentSection isLoading={isLoading} content={data?.blog?.content} />
    </div>
  );
};

export default SingleBlogPage;
