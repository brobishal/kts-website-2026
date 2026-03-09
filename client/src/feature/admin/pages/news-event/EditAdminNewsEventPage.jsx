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
import { fetchSingleNewsEventById, updateNewsEvent } from "../../services/newsEventServices";
const EditAdminNewsEventPage = () => {

  const { id } = useParams(); // Get the blog ID from the URL parameters

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();


  const { data, isLoading, isError } = useQuery({
    queryKey: ["NewsEvents", id],
    queryFn: async () => {
      try {
        return await fetchSingleNewsEventById(id);
      } catch (error) {
        console.error("Error fetching blog data:", error);
      }
    },
  });

  // Set values in the form fields after data is fetched
  useEffect(() => {
    if (data?.newsEvent) {
      setValue("title", data?.newsEvent.title);
      setValue("url", data?.newsEvent.url);
      setValue("imageAlt", data?.newsEvent.imageAlt);
    }
  }, [data, setValue]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("url", data.url);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }
      formData.append("imageAlt", data.imageAlt);

      const result = await updateNewsEvent(id, formData);

      // reset();
      // setResetEditor(true); // Reset the editor after submisasion
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };


  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading blog data</div>;

  return (
    <RootLayout>
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Edit News/Event</h1>
          <Button
            className="bg-secondary"
            btnName="View news/event"
            to="/admin/news-event"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="border-gray-300 border-[1px] px-5 py-2 mt-7 rounded-md"
        >
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Title"
              type="text"
              name="title"
              required="required"
              {...register("title", { required: true })}
            />
          </div>

          <div className="flex items-center justify-between gap-5">
            <Input
              label="Url"
              type="text"
              name="url"
              required="required"
              {...register("url", { required: true })}
            />
            <InputFile
              label="Image"
              name="image"
              type="file"
              {...register("image")}
            />
            <Input
              label="Image Alt"
              type="text"
              name="imageAlt"
              {...register("imageAlt")}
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


export default EditAdminNewsEventPage;