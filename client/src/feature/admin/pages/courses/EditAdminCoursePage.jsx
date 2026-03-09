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
  fetchSingleCourseById,
  updateCourse,
} from "../../services/courseServices";

const EditAdminCoursePage = () => {
  const [resetEditor, setResetEditor] = useState(false); // State to reset the editor

  const { id } = useParams(); // Get the course ID from the URL parameters

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const richTextEditorRef = useRef(null); // Ref to the Tiptap editor

  const { data, isLoading, isError } = useQuery({
    queryKey: ["Course", id],
    queryFn: async () => {
      try {
        return await fetchSingleCourseById(id);
      } catch (error) {
        console.error("Error fetching course data:", error);
      }
    },
  });

  // Set values in the form fields after data is fetched
  useEffect(() => {
    if (data?.course) {
      setValue("title", data?.course.title);
      setValue("category", data?.course.category);
      setValue("metaTitle", data?.course.metaTitle);
      setValue("metaDescription", data?.course.metaDescription);
      setValue("url", data?.course.url);
      setValue("imageAlt", data?.course.imageAlt);
      setValue("content", data?.course.content); // Pass the content to the editor
    }
  }, [data, setValue]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("category", data.category);
      formData.append("metaTitle", data.metaTitle);
      formData.append("metaDescription", data.metaDescription);
      formData.append("url", data.url);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }
      formData.append("imageAlt", data.imageAlt);
      formData.append("content", data.content);

      const result = await updateCourse(id, formData);

      // reset();
      // setResetEditor(true); // Reset the editor after submisasion
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const contentValue = watch("content") || ""; // Get content value from the form

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading course data</div>;

  return (
    <RootLayout>
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Edit Course</h1>
          <Button
            className="bg-secondary"
            btnName="View Courses"
            to="/admin/courses"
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
            <Input
              label="Category"
              type="category"
              name="category"
              required="required"
              {...register("category", { required: true })}
            />
          </div>

          <div className="flex items-center justify-between gap-5">
            <Input
              label="Meta Title"
              type="text"
              name="metaTitle"
              {...register("metaTitle")}
            />
            <Input
              label="Meta Description"
              type="text"
              name="metaDescription"
              {...register("metaDescription")}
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

          {/* Pass the content value to the editor */}
          <RichTextEditor
            defaultValue={data?.course.content}
            value={contentValue} // Pass the content value as the editor's value
            richTextEditorRef={richTextEditorRef}
            onChange={(value) =>
              setValue("content", value, { shouldValidate: true })
            } // Update form content
            resetEditor={resetEditor} // Reset the editor state after form submission
          />

          {/* Hidden input to register the content field */}
          <input type="hidden" {...register("content", { required: true })} />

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

export default EditAdminCoursePage;
