import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import RootLayout from "../../../../layout/RootLayout";
import { Link } from "react-router-dom";
import Input from "../../components/input/Input";
import InputFile from "../../components/input/InputFile";
import Button from "../../components/button/Button";
import RichTextEditor from "../../components/rich-texteditor/RichTextEditor";
import { useForm } from "react-hook-form";
import {
  fetchSingleTestimonialById,
  updateTestimonial,
} from "../../services/testimonialServices";

const EditTestimonial = () => {
  const { id } = useParams(); // Get the course ID from the URL parameters

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["Testimonials", id],
    queryFn: async () => {
      try {
        return await fetchSingleTestimonialById(id);
      } catch (error) {
        console.error("Error fetching course data:", error);
      }
    },
  });

  // Set values in the form fields after data is fetched
  useEffect(() => {
    if (data?.testimonial) {
      setValue("videoImbedLink", data?.testimonial.videoImbedLink);
    }
  }, [data, setValue]);

  const onSubmit = async (data) => {
    try {
      await updateTestimonial(id, data);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading course data</div>;

  return (
    <RootLayout>
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Edit Testimonial</h1>
          <Button
            className="bg-secondary"
            btnName="View Testimonials"
            to="/admin/testimonials"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="border-gray-300 border-[1px] px-5 py-2 mt-7 rounded-md"
        >
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Upload Youtube Imbed Link"
              name="videoImbedLink"
              type="text"
              // onChange={handleFileChange}
              // inputRef={ref}
              {...register("videoImbedLink", {required:true})}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 font-bold text-white uppercase rounded cursor-pointer bg-primary px-7"
          >
            Update
          </button>
        </form>
      </div>
    </RootLayout>
  );
};

export default EditTestimonial;
