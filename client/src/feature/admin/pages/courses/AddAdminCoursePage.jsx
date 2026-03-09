import { useState, useRef } from "react";

import RootLayout from "../../../../layout/RootLayout";
import Input from "../../components/input/Input";
import InputFile from "../../components/input/InputFile";
import Button from "../../components/button/Button";
import RichTextEditor from "../../components/rich-texteditor/RichTextEditor";
import { useForm } from "react-hook-form";
import { createCourse } from "../../services/courseServices";

const AddAdminCoursePage = () => {
  const [resetEditor, setResetEditor] = useState(false); // State to reset the editor

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const richTextEditorRef = useRef(null); // Ref to the Tiptap editor

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("category", data.category);
      formData.append("metaTitle", data.metaTitle);
      formData.append("metaDescription", data.metaDescription);
      formData.append("url", data.url);

      // `data.image` is a FileList (from input type="file"), so get first file
      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }
      formData.append("imageAlt", data.imageAlt);
      formData.append("content", data.content);

      const result = await createCourse(formData);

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
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Add Course</h1>
          <Button
            className="bg-secondary"
            btnName="View Courses"
            to="/admin/courses"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className=" border-gray-300 border-[1px] px-5 py-2 mt-7 rounded-md"
          // onSubmit={handleBlogFormField}
        >
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Title"
              type="text"
              name="title"
              // value={title}
              // onChange={handleChange}
              required="required"
              {...register("title", { required: true })}
            />

            <Input
              label="Category"
              type="category"
              name="category"
              // value={category}
              // onChange={handleChange}
              required="required"
              {...register("category", { required: true })}
            />
          </div>
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Meta Title (optional)"
              type="text"
              name="metaTitle"
              // value={title}
              // onChange={handleChange}
              required="required"
              {...register("metaTitle", { required: true })}
            />

            <Input
              label="Meta Description (optional) "
              type="text"
              name="metaDescription"
              // value={category}
              // onChange={handleChange}
              required="required"
              {...register("metaDescription", { required: true })}
            />
          </div>
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Url"
              type="text"
              name="url"
              // value={url}
              // onChange={handleChange}
              required="required"
              {...register("url", { required: true })}
            />

            <InputFile
              label="Image"
              name="image"
              type="file"
              // onChange={handleFileChange}
              // inputRef={ref}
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
          {/* <TextEditor name="content" value={content} onChange={handleContent} /> */}
          {/* <RichTextEditor
            name="content"
            {...register("content", { required: true })}
          /> */}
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
          <button
            type="submit"
            className="w-full py-3 font-bold text-white uppercase rounded cursor-pointer bg-primary px-7"
          >
            Submit
          </button>{" "}
        </form>
      </div>
    </RootLayout>
  );
};

export default AddAdminCoursePage;
