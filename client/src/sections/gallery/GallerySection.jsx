import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import LightGallery from "lightgallery/react";
import { fetchPicture } from "../../services/pictureServices";

// Import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

// Import plugins
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

export const GallerySection = () => {
  const [pageNumber] = useState(1); // Currently static, can be updated for pagination

  const { data, isLoading, isError } = useQuery({
    queryKey: ["pictures", pageNumber],
    queryFn: () => fetchPicture(pageNumber),
  });

  const onInit = () => {};

  if (isError) {
    return (
      <div className="py-10 text-center text-red-500">
        Failed to load gallery images.
      </div>
    );
  }

  const pictures = data?.data?.results || [];

  return (
    <div className="pb-20 m-10 px-padding lg:m-20">
      {isLoading ? (
        <div className="flex items-center justify-center max-w-sm bg-gray-100 animate-pulse dark:bg-gray-400 h-[400px] w-full object-cover rounded-3xl"></div>
      ) : (
        <LightGallery
          onInit={onInit}
          speed={500}
          plugins={[lgThumbnail, lgZoom]}
          elementClassNames="custom-wrapper-class"
        >
          {pictures.map(({ image, imageAlt }, index) => (
            <a
              key={index}
              href={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
              className="relative transition-all duration-500 ease-in-out group hover:scale-105 rounded-3xl"
            >
              <div className="absolute inset-0 cursor-pointer rounded-3xl bg-black/30 hover:bg-transparent"></div>
              <img
                alt={imageAlt}
                loading="lazy"
                src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                className="h-[300px] w-full object-cover rounded-3xl"
              />
            </a>
          ))}
        </LightGallery>
      )}
    </div>
  );
};
