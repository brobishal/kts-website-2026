import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";
import { studentTableData } from "../../utils/AdminConstants";
import { MdDeleteOutline } from "react-icons/md";
import Pagination from "../../components/pagination/Pagination";
import { useState, useEffect } from "react";
import StudentTableRowSkeleton from "../../components/skeleton/StudentTableRowSkeleton";
import {
  useQueryClient,
  useMutation,
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import { fetchStudent, deleteStudent } from "../../services/studentServices";

const AdminStudentPage = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["students", pageNumber],
    queryFn: async () => {
      const res = await fetchStudent(pageNumber);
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
      return await deleteStudent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["students", pageNumber]);
    },
  });

  return (
    <RootLayout>
      <TitleHeader title="Student" to="" btnName="" />
      <table className="w-full mt-10 text-base text-left text-black bg-white border table-auto border-slate-400">
        <thead className="border border-slate-400 bg-primary">
          <tr className="text-white">
            {studentTableData.map((title) => (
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
            ? [...Array(5)].map((_, i) => <StudentTableRowSkeleton key={i} />)
            : data?.data?.results.map(
                ({
                  id,
                  name,
                  email,
                  phone,
                  courseName,
                  address,
                  createdAt,
                }) => {
                  return (
                    <tr key={id}>
                      <td className="px-6 py-2 border border-slate-400">
                        {id}
                      </td>
                      <td className="w-[300px] px-6 py-2 border border-slate-400">
                        {name}
                      </td>

                      <td className="w-auto px-6 py-2 border border-slate-400">
                        {email}
                      </td>
                      <td className="px-6 py-2 border border-slate-400 w-60">
                        {phone}
                      </td>

                      <td className="w-auto px-6 py-2 border border-slate-400">
                        {courseName}
                      </td>

                      <td className="w-auto px-6 py-2 border border-slate-400">
                        {address}
                      </td>
                      <td className="w-auto px-6 py-2 border border-slate-400">
                        {new Date(createdAt).toLocaleDateString()}
                      </td>
                      <td className="flex items-center justify-center w-full h-full py-8 gap-7 border-slate-400">
                        <MdDeleteOutline
                          className="text-2xl cursor-pointer text-primary"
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

export default AdminStudentPage;
