import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";
import { testimonialTableData } from "../../utils/AdminConstants";
import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { GoEye } from "react-icons/go";
import Pagination from "../../components/pagination/Pagination";
import { useState, useEffect } from "react";
import TestimonialTableRowSkeleton from "../../components/skeleton/TestimonialTableRowSkeleton";
import {
  useQueryClient,
  useMutation,
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  fetchTestimonial,
  deleteTestimonial,
} from "../../services/testimonialServices";

const AdminTestimonials = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["testimonials", pageNumber],
    queryFn: async () => {
      const res = await fetchTestimonial(pageNumber);

      return res;
    },
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (data?.data?.totalPages) {
      setTotalPages(data.data.totalPages);
    }
  }, [data]);

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await deleteTestimonial(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["testimonials", pageNumber]);
    },
  });

  return (
    <RootLayout>
      <TitleHeader
        title="Testimonial"
        to="/admin/testimonials/add-testimonial"
        btnName="Add Testimonial"
      />
      <table className="w-full mt-10 text-base text-left text-black bg-white border table-auto border-slate-400">
        <thead className="border border-slate-400 bg-primary">
          <tr className="text-white">
            {testimonialTableData.map((title) => (
              <th
                className="px-6 py-2 font-bold border border-slate-400"
                key={title}
              >
                {title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-xs bg-white">
          {isLoading
            ? [...Array(5)].map((_, i) => (
                <TestimonialTableRowSkeleton key={i} />
              ))
            : data?.data?.results.map(({ id, videoImbedLink }) => {
                return (
                  <tr key={id}>
                    <td className="px-6 py-2 border border-slate-400">{id}</td>
                    <td className="w-full px-6 py-2 border border-slate-400">
                      {videoImbedLink}
                    </td>
                    <td className="flex justify-start px-6 py-2 mt-10 gap-7">
                      <Link to={`/admin/testimonials/edit-testimonial/${id}`}>
                        <FiEdit className="text-2xl text-primary" />
                      </Link>

                      <MdDeleteOutline
                        className="text-2xl cursor-pointer text-primary"
                        onClick={() => deleteMutation.mutate(id)}
                      />
                    </td>
                  </tr>
                );
              })}
        </tbody>
      </table>
      <Pagination
        totalPages={totalPages}
        page={pageNumber}
        setPageNumber={setPageNumber}
      />
    </RootLayout>
  );
};

export default AdminTestimonials;
