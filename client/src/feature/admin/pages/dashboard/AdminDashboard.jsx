import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";
import { ImBooks } from "react-icons/im";
import { useQuery } from "@tanstack/react-query";
import { fetchStudent } from "../../services/studentServices";
import { useState } from "react";

const AdminDashboard = () => {
  const [pageNumber, setPageNumber] = useState(1);

  const { isLoading, isError, data, error } = useQuery({
    queryKey: ["students", pageNumber],
    queryFn: async () => await fetchStudent(pageNumber),
  });

  return (
    <RootLayout>
      <TitleHeader
        title="Welcome to Dashboard"
        to="http://localhost:5173/admin/courses/add-course"
        btnName="Add Course"
      />

      <div className="grid grid-cols-2 mt-20">
        {isLoading ? (
          <div className="animate-pulse">
            <div className="w-16 h-16 mb-6 bg-gray-300 rounded-full"></div>
            <div className="w-3/4 h-6 mb-4 bg-gray-300 rounded"></div>
            <div className="w-1/3 h-10 bg-gray-300 rounded"></div>
          </div>
        ) : (
          <div class="max-w-sm w-full bg-white rounded-lg shadow-sm bg-primary p-4 md:p-6">
            <div class="flex justify-between">
              <div>
                <h5 class="leading-none text-3xl font-bold text-gray-900 dark:text-white pb-2">
                  {data?.data?.totalResults}
                </h5>
                <p class="text-base font-normal text-gray-500 dark:text-gray-400">
                  Register Student
                </p>
              </div>
              <div class="flex items-center px-2.5 py-0.5 text-base font-semibold text-secondary text-center">
                
                <ImBooks className="text-3xl" />
              </div>
            </div>
          </div>
        )}
      </div>
    </RootLayout>
  );
};

export default AdminDashboard;
