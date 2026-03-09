import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import RootLayout from "../../../../layout/RootLayout";
import { Link } from "react-router-dom";
import Input from "../../components/input/Input";
import InputFile from "../../components/input/InputFile";
import Button from "../../components/button/Button";
import RichTextEditor from "../../components/rich-texteditor/RichTextEditor";
import { set, useForm } from "react-hook-form";
import { fetchSingleBlogById, updateBlog } from "../../services/blogServices";

const EditBlogAdminBlogPage = () => {
  const [isReady, setIsReady] = useState(false); // State to track if the editor is ready 
  const [resetEditor, setResetEditor] = useState(false); // State to reset the editor

  const { id } = useParams(); // Get the blog ID from the URL parameters

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const richTextEditorRef = useRef(null); // Ref to the Tiptap editor

  const { data, isLoading, isError, isPending } = useQuery({
    queryKey: ["Blogs", id],
    queryFn: async () => {
      try {
        return await fetchSingleBlogById(id);
      } catch (error) {
        console.error("Error fetching blog data:", error);
      }
    },
  });

  // Set values in the form fields after data is fetched
  useEffect(() => {
    if (data?.blog) {
      setValue("title", data.blog.title);
      setValue("metaTitle", data.blog.metaTitle);
      setValue("metaDescription", data.blog.metaDescription);
      setValue("url", data.blog.url);
      setValue("imageAlt", data.blog.imageAlt);
      setValue("content", data.blog.content); // Pass the content to the editor
      setIsReady(true); // Mark the editor as ready
    }
  }, [data, setValue]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("metaTitle", data.metaTitle);
      formData.append("metaDescription", data.metaDescription);
      formData.append("url", data.url);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }
      formData.append("imageAlt", data.imageAlt);
      formData.append("content", data.content);
      await updateBlog(id, formData);

      // reset();
      // setResetEditor(true); // Reset the editor after submisasion
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const contentValue = watch("content") || ""; // Get content value from the form

  return (
     <RootLayout>
    {/* Show loading spinner while fetching blog data */}
    {(isLoading || !data?.blog) && (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-t-2 border-b-2 border-blue-600 rounded-full animate-spin"></div>
      </div>
    )}

    {/* Render form only when data is loaded */}
    {data?.blog && (
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Edit Blog</h1>
          <Button className="bg-secondary" btnName="View Blogs" to="/admin/blogs" />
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
              {...register("title", { required: true })}
            />
          </div>

          <div className="flex items-center justify-between gap-5">
            <Input label="Meta Title" type="text" {...register("metaTitle")} />
            <Input label="Meta Description" type="text" {...register("metaDescription")} />
          </div>

          <div className="flex items-center justify-between gap-5">
            <Input label="Url" type="text" {...register("url", { required: true })} />
            <InputFile label="Image" type="file" {...register("image")} />
            <Input label="Image Alt" type="text" {...register("imageAlt")} />
          </div>

          <RichTextEditor
            defaultValue={data?.blog?.content}
            value={contentValue}
            richTextEditorRef={richTextEditorRef}
            onChange={(value) => setValue("content", value, { shouldValidate: true })}
            resetEditor={resetEditor}
          />

          <input type="hidden" {...register("content", { required: true })} />

          <button
            type="submit"
            className="w-full py-3 mt-5 font-bold text-white uppercase rounded cursor-pointer bg-primary px-7"
          >
            Update
          </button>
        </form>
      </div>
    )}
  </RootLayout>
  );
};


export default EditBlogAdminBlogPage;