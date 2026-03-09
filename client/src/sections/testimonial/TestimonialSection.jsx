// import { useState, useEffect } from "react";
// import { fetchTestimonial } from "../../services/testimonialServices";
// import { useQuery, keepPreviousData } from "@tanstack/react-query";
// import Pagination from "../../feature/admin/components/pagination/Pagination";

// export const TestimonialSection = () => {
//   const [pageNumber, setPageNumber] = useState(1);
//   const [totalPages, setTotalPages] = useState(null);

//   const { isPending, isLoading, isError, data } = useQuery({
//     queryKey: ["testimonial", pageNumber],
//     queryFn: () => fetchTestimonial(pageNumber),
//     placeholderData: keepPreviousData,
//   });

//   useEffect(() => {
//     if (data?.data?.totalPages) {
//       setTotalPages(data.data.totalPages);
//     }
//   }, [data]);

//   return (
//     <div className="w-full padding-xy">
//       <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
//         {isLoading || isPending
//           ? Array.from({ length: 3 }).map((_, i) => (
//               <div
//                 key={i}
//                 role="status"
//                 className="flex items-center justify-center h-56 max-w-sm bg-gray-300 rounded-lg animate-pulse dark:bg-gray-700"
//               >
//                 <svg
//                   height="50pt"
//                   viewBox="0 -77 512.00213 512"
//                   width="50pt"
//                   xmlns="http://www.w3.org/2000/svg"
//                   id="fi_1384060"
//                 >
//                   <path
//                     d="m501.453125 56.09375c-5.902344-21.933594-23.195313-39.222656-45.125-45.128906-40.066406-10.964844-200.332031-10.964844-200.332031-10.964844s-160.261719 0-200.328125 10.546875c-21.507813 5.902344-39.222657 23.617187-45.125 45.546875-10.542969 40.0625-10.542969 123.148438-10.542969 123.148438s0 83.503906 10.542969 123.148437c5.90625 21.929687 23.195312 39.222656 45.128906 45.128906 40.484375 10.964844 200.328125 10.964844 200.328125 10.964844s160.261719 0 200.328125-10.546875c21.933594-5.902344 39.222656-23.195312 45.128906-45.125 10.542969-40.066406 10.542969-123.148438 10.542969-123.148438s.421875-83.507812-10.546875-123.570312zm0 0"
//                     fill="#f00"
//                   ></path>
//                   <path
//                     d="m204.96875 256 133.269531-76.757812-133.269531-76.757813zm0 0"
//                     fill="#fff"
//                   ></path>
//                 </svg>
//               </div>
//             ))
//           : data?.data?.results?.map(({ videoImbedLink }, index) =>
//               videoImbedLink ? (
//                 <iframe
//                   key={index}
//                   width="100%"
//                   height="315"
//                   src={videoImbedLink}
//                   title={`Testimonial video ${index + 1}`}
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   referrerPolicy="strict-origin-when-cross-origin"
//                   allowFullScreen
//                   className="rounded-xl"
//                   loading="lazy"
//                 />
//               ) : (
//                 <div
//                   key={index}
//                   className="flex items-center justify-center w-full h-48 bg-gray-200 rounded-xl"
//                 >
//                   No video available
//                 </div>
//               )
//             )}
//       </div>

//       <Pagination
//         totalPages={totalPages}
//         page={pageNumber}
//         setPageNumber={setPageNumber}
//       />
//     </div>
//   );
// };


import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTestimonial } from "../../services/testimonialServices";
import Pagination from "../../feature/admin/components/pagination/Pagination";

export const TestimonialSection = () => {
  const [pageNumber, setPageNumber] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["testimonial", pageNumber],
    queryFn: () => fetchTestimonial(pageNumber),
  });

  const testimonials = data?.data?.results || [];
  const totalPages = data?.data?.totalPages || 0;

  if (isError) {
    return (
      <div className="py-10 text-center text-red-500">
        Failed to load testimonials.
      </div>
    );
  }

  return (
    <div className="w-full padding-xy">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                role="status"
                className="flex items-center justify-center h-56 max-w-sm bg-gray-300 rounded-lg animate-pulse dark:bg-gray-700"
              >
                <svg
                  height="50pt"
                  viewBox="0 -77 512.00213 512"
                  width="50pt"
                  xmlns="http://www.w3.org/2000/svg"
                  id="fi_1384060"
                >
                  <path
                    d="m501.453125 56.09375c-5.902344-21.933594-23.195313-39.222656-45.125-45.128906-40.066406-10.964844-200.332031-10.964844-200.332031-10.964844s-160.261719 0-200.328125 10.546875c-21.507813 5.902344-39.222657 23.617187-45.125 45.546875-10.542969 40.0625-10.542969 123.148438-10.542969 123.148438s0 83.503906 10.542969 123.148437c5.90625 21.929687 23.195312 39.222656 45.128906 45.128906 40.484375 10.964844 200.328125 10.964844 200.328125 10.964844s160.261719 0 200.328125-10.546875c21.933594-5.902344 39.222656-23.195312 45.128906-45.125 10.542969-40.066406 10.542969-123.148438 10.542969-123.148438s.421875-83.507812-10.546875-123.570312zm0 0"
                    fill="#f00"
                  ></path>
                  <path
                    d="m204.96875 256 133.269531-76.757812-133.269531-76.757813zm0 0"
                    fill="#fff"
                  ></path>
                </svg>
              </div>
            ))
          : testimonials.map(({ videoImbedLink }, index) =>
              videoImbedLink ? (
                <iframe
                  key={index}
                  width="100%"
                  height="315"
                  src={videoImbedLink}
                  title={`Testimonial video ${index + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="rounded-xl"
                  loading="lazy"
                />
              ) : (
                <div
                  key={index}
                  className="flex items-center justify-center w-full h-48 bg-gray-200 rounded-xl"
                >
                  No video available
                </div>
              )
            )}
      </div>

      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          page={pageNumber}
          setPageNumber={setPageNumber}
        />
      )}
    </div>
  );
};
