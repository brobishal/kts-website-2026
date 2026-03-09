import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";
import { courseTableData } from "../../utils/AdminConstants";
import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { GoEye } from "react-icons/go";
import Pagination from "../../components/pagination/Pagination";
import { useState, useEffect } from "react";
import {
  useQueryClient,
  useMutation,
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import { fetchCourse, deleteCourse } from "../../services/courseServices";

const AdminCoursePage = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["courses", pageNumber],
    queryFn: async () => {
      const res = await fetchCourse(pageNumber);

      return res;
    },
    placeholderData: keepPreviousData,
  });

  console.log(data)

  useEffect(() => {
    if (data?.data?.totalPages) {
      setTotalPages(data.data.totalPages);
    }
  }, [data]);

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await deleteCourse(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
    },
  });

  return (
    <RootLayout>
      <TitleHeader
        title="Courses"
        to="http://localhost:5173/admin/courses/add-course"
        btnName="Add Course"
      />
      <table className="w-full mt-10 text-base text-left text-black bg-white border table-auto border-slate-400">
        <thead className="border border-slate-400 bg-primary">
          <tr className="text-white">
            {courseTableData.map((title) => (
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
          {data?.data?.map(({ id, title, url, category, image }) => {
            return (
              <tr key={id}>
                <td className="px-6 py-2 border border-slate-400">{id}</td>
                <td className="w-1/2 px-6 py-2 border border-slate-400">
                  {title}
                </td>

                <td className="w-auto px-6 py-2 border border-slate-400">
                  {category}
                </td>
                <td className="px-6 py-2 border border-slate-400 w-[500px]">
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                    alt="blog img"
                    className="object-cover w-20 h-20"
                    loading="lazy"
                  />
                </td>

                <td className="flex justify-start px-6 py-2 mt-10 gap-7">
                  <Link to={`/admin/courses/edit-course/${id}`}>
                    <FiEdit className="text-2xl text-primary" />
                  </Link>
                  <MdDeleteOutline
                    className="text-2xl cursor-pointer text-primary"
                    onClick={() => deleteMutation.mutate(id)}
                  />
                  <Link to={`/blog/${url}`}>
                    <GoEye className="text-2xl cursor-pointer text-primary" />
                  </Link>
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

export default AdminCoursePage;
