import Hero from "../components/common/hero-section/Hero";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchSingleCourse } from "../feature/admin/services/courseServices";
import { useMeta } from "../hooks/useMeta";

const SingleCoursePage = () => {
  const { url } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["singleBlog"],
    queryFn: async () => await fetchSingleCourse(url),
  });

  console.log(data);

  const CourseHeroData = {
    img: `${import.meta.env.VITE_IMAGE_URL}/${data?.course?.image}`,
    title: data?.course?.title,
    description: data?.course?.metaDescription,
    category: data?.course?.category,
  };

  useMeta({
    title: data?.course?.title,
    description: data?.course?.metaDescription,
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/courses/${data?.course?.url}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/courses/${data?.course?.url}`
    }`,
    ogTitle: data?.course?.title,
    ogDescription: data?.course?.metaDescription,
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/courses/${data?.course?.url}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/courses/${data?.course?.url}`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${data?.course?.image}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${data?.course?.image}`
    }`,
  });

  return (
    <>
      <Hero HeroData={CourseHeroData} />
      <div className="w-full padding-xy" id="content">
        <div
          className="flex flex-col gap-3 font-light md:gap-7"
          dangerouslySetInnerHTML={{ __html: data?.course?.content }}
        ></div>
      </div>
    </>
  );
};

export default SingleCoursePage;
