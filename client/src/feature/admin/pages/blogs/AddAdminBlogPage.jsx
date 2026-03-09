import { useState, useRef } from "react";
import RootLayout from "../../../../layout/RootLayout";
import { Link } from "react-router-dom";
import Input from "../../components/input/Input";
import InputFile from "../../components/input/InputFile";
import Button from "../../components/button/Button";
import RichTextEditor from "../../components/rich-texteditor/RichTextEditor";
import { useForm } from "react-hook-form";
import { createBlog } from "../../services/blogServices";


const AddAdminBlogPage = () => {
  const [resetEditor, setResetEditor] = useState(false); // State to reset the editor

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

    const richTextEditorRef = useRef(null); // Ref to the Tiptap editor
  

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("metaTitle", data.metaTitle);
      formData.append("metaDescription", data.metaDescription);
      formData.append("url", data.url);

      // `data.image` is a FileList (from input type="file"), so get first file
      if (data.image && data.image[0]) {
        console.log(data.image[0]);
        formData.append("image", data.image[0]);
      }
      formData.append("imageAlt", data.imageAlt);
      formData.append("content", data.content);
      console.log("Form Data:", formData);
      const result = await createBlog(formData);
      console.log(result);
      reset();
      setResetEditor(true); // Reset the editor state
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const contentValue = watch("content") || "";

  return (
    <RootLayout>
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between ">
          <h1 className="text-2xl font-bold text-primary">Add Blog</h1>
          <Button
            className="bg-secondary"
            btnName="View Blogs"
            to="/admin/blogs"
          />
        </div>

        <form
          className=" border-gray-300 border-[1px] px-5 py-2 mt-7 rounded-md"
          encType="multipart/form-data"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Title"
              type="text"
              name="title"
              {...register("title")}
            />

            <Input
              label="Meta Title"
              type="text"
              name="metaTitle"
              {...register("metaTitle")}
            ></Input>

            <Input
              label="Meta Description"
              type="text"
              name="metaDescription"
              {...register("metaDescription")}
            ></Input>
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
              // value={imageAlt}
              // onChange={handleChange}
              {...register("imageAlt", { required: true })}
            />
          </div>


                    <RichTextEditor
            value={contentValue}
            richTextEditorRef={richTextEditorRef}
            onChange={(value) =>
              setValue("content", value, { shouldValidate: true })
            }
            resetEditor={resetEditor} // Pass the resetEditor prop
          />
          {/* Hidden input to register the content field */}
          <input type="hidden" {...register("content", { required: true })} />

          {/* <textarea
            className="border rounded-md"
            {...register("content")}
          ></textarea> */}
          <input
            type="submit"
            className="px-5 py-3 text-base text-white uppercase rounded-lg w-fit hover:cursor-pointer bg-secondary"
          />
        </form>
      </div>
    </RootLayout>
  );
};

export default AddAdminBlogPage;
