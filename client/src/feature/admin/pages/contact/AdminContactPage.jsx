import { useEffect } from "react";
import TitleHeader from "../../components/TitleHeader";
import RootLayout from "../../../../layout/RootLayout";
import { Link } from "react-router-dom";

// import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { GoEye } from "react-icons/go";
import { contactTableData } from "../../utils/AdminConstants";
import { fetchContact } from "../../services/contactService";
import TableRowSkeleton from "../../components/skeleton/TableRowSkeleton";
import ContactTableRowSkeleton from "../../components/skeleton/ContactTableRowSkeleton";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";
import Pagination from "../../components/pagination/Pagination";
import { deleteContact } from "../../services/courseServices";

const AdminContactPage = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["contacts", pageNumber],
    queryFn: async () => {
      return await fetchContact(pageNumber);
    },
    keepPreviousData: true,
  });

  useEffect(() => {
    if (data?.data?.totalPages) {
      setTotalPages(data.data.totalPages);
    }
  }, [data]);

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await deleteContact(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["contacts", pageNumber]);
    },
  });

  return (
    <RootLayout>
      <TitleHeader title="Contact" />
      <table className="w-full mt-10 text-base text-left text-black bg-white border table-auto border-slate-400">
        <thead className="border border-slate-400 bg-primary">
          <tr className="text-white">
            {contactTableData.map((title) => (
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
            ? Array.from({ length: 5 }).map((_, index) => (
                <ContactTableRowSkeleton key={index} />
              ))
            : data?.data?.results.map(
                ({ id, name, email, subject, message, createdAt }) => {
                  return (
                    <tr key={id} className="">
                      <td className="px-6 py-2 border border-slate-400">
                        {id}
                      </td>
                      <td className="px-6 py-2 border border-slate-400">
                        {name}
                      </td>
                      <td className="px-6 py-2 border border-slate-400 w-60">
                        {email}
                      </td>
                      <td className="px-6 py-2 border border-slate-400">
                        {subject}
                      </td>
                      <td className="px-6 py-2 border border-slate-400 w-60">
                        {message}
                      </td>
                      <td className="px-6 py-2 border border-slate-400 w-60">
                        {new Date(createdAt).toLocaleDateString()}
                      </td>
                      <td className="flex items-center justify-center w-full h-full py-8 border-b-[1px] gap-7 border-slate-400">
                        {/* <Link to={`/admin/contact/edit/${id}`}>
                      <FiEdit className="text-2xl text-primary" />
                    </Link> */}
                        <MdDeleteOutline
                          className="text-2xl cursor-pointer text-primary "
                          // onClick={() => handleDeleteClick(_id)} // Use memoized function
                          onClick={() => deleteMutation.mutate(id)}
                        />
                      </td>
                    </tr>
                  );
                }
              )}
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

export default AdminContactPage;
