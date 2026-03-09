import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";

import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { GoEye } from "react-icons/go";
import { blogTableData } from "../../utils/AdminConstants";
import Pagination from "../../components/pagination/Pagination";
import TableRowSkeleton from "../../components/skeleton/TableRowSkeleton";
import { useEffect, useState } from "react";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { fetchBlog, deleteBlog } from "../../services/blogServices";

const AdminBlogPage = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["Blogs", pageNumber],
    queryFn: async () => {
      const result = await fetchBlog(pageNumber);
      return result;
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
      prompt
      return await deleteBlog(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["Blogs", pageNumber]);
    },
  });

  return (
    <RootLayout>
      <div className="rounded-md bg-opacity-20">
        <TitleHeader
          title="Blogs"
          to="/admin/blogs/add-blog"
          btnName="Add Blog"
        />
        <table className="w-full mt-10 text-base text-left bg-white border table-auto border-slate-400">
          <thead className="text-white border border-slate-400 bg-primary">
            <tr className="text-white">
              {blogTableData.map((item) => (
                <th className="px-6 py-2 font-bold border border-slate-400">
                  {item}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="text-xs">
            {/* Table Content */}
            {isLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <TableRowSkeleton key={index} />
                ))
              : data?.data?.results?.map(
                  ({ id, title, url, createdAt, image }) => {
                    return (
                      <tr key={id}>
                        <td className="px-6 py-2 border border-slate-400">
                          {id}
                        </td>
                        <td className="w-1/2 px-6 py-2 border border-slate-400">
                          {title}
                        </td>
                        <td className="px-6 py-2 border border-slate-400 w-60">
                          <img
                            src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                            alt="blog img"
                            className="object-cover w-20 h-20"
                            loading="lazy"
                          />
                        </td>

                        <td className="w-auto px-6 py-2 border border-slate-400">
                          {new Date().toDateString(createdAt)}
                        </td>

                        <td className="flex justify-start px-6 py-2 mt-10 gap-7">
                          <Link to={`/admin/blog/edit-blog/${id}`}>
                            <FiEdit className="text-2xl text-primary" />
                          </Link>
                          <MdDeleteOutline
                            className="text-2xl cursor-pointer text-primary"
                            onClick={() => deleteMutation.mutate(id)}
                          />
                          <Link to={`/blogs/${url}`}>
                            <GoEye className="text-2xl cursor-pointer text-primary" />
                          </Link>
                        </td>
                      </tr>
                    );
                  }
                )}
          </tbody>
        </table>
      </div>
      <Pagination
        totalPages={totalPages}
        page={pageNumber}
        setPageNumber={setPageNumber}
      />
    </RootLayout>
  );
};

export default AdminBlogPage;
