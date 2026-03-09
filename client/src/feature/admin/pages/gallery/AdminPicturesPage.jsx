import React, { useEffect, useState } from "react";
import Pagination from "../../components/pagination/Pagination";

import RootLayout from "../../../../layout/RootLayout";
import TitleHeader from "../../components/TitleHeader";

import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { deletePicture, fetchPicture } from "../../services/picture.Services";
import { pictureTableData } from "../../utils/AdminConstants";
import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import PictureTableRowSkeleton from "../../components/skeleton/PictureTableRowSkeleton";
const AdminPicturesPage = () => {
  const queryClient = useQueryClient();

  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["Pictures", pageNumber],
    queryFn: async () => {
      const result = await fetchPicture(pageNumber);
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
      return await deletePicture(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries("Pictures", pageNumber);
    },
  });

  return (
    <RootLayout>
      <TitleHeader
        title="Pictures"
        btnName="Add Picture"
        to="/admin/pictures/add-picture"
      />

      <table className="w-full mt-10 text-base text-left bg-white border table-auto border-slate-400">
        <thead className="text-white border border-slate-400 bg-primary">
          <tr className="text-white">
            {pictureTableData.map((item, index) => (
              <th
                key={index}
                className="px-6 py-2 font-bold border border-slate-400"
              >
                {item}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="text-xs">
          {/* Table Content */}


          {isLoading ? [...Array(5)].map((_, i) => <PictureTableRowSkeleton key={i} />) : data?.data?.results?.map(({ id, image, imageAlt }) => {
            return (
              <tr key={id}>
                <td className="px-6 py-2 border border-slate-400">{id}</td>
                <td className="w-full px-6 py-2 border border-slate-400">
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                    alt="blog img"
                    className="object-cover w-20 h-20"
                    loading="lazy"
                  />
                </td>

                <td className="flex justify-start px-6 py-2 mt-10 gap-7">
                  <Link to={`/admin/pictures/edit-picture/${id}`}>
                    <FiEdit className="text-2xl text-primary" />
                  </Link>
                  <MdDeleteOutline
                    className="text-2xl cursor-pointer text-primary"
                    onClick={() => deleteMutation.mutate(id)}
                  />
                  {/* <Link to={`/blog/${url}`}>
                      <GoEye className="text-2xl cursor-pointer text-primary" />
                    </Link> */}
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

export default AdminPicturesPage;
