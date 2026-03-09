import RootLayout from "../../../../layout/RootLayout";
import Input from "../../components/input/Input";
import Button from "../../components/button/Button";
import { useForm } from "react-hook-form";
import { createTestimonial } from "../../services/testimonialServices";

const AddTestimonial = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const result = await createTestimonial(data);

      reset();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <RootLayout>
      <div className="p-5 rounded-md bg-accent bg-opacity-20">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Add Testimonial</h1>
          <Button
            className="bg-secondary"
            btnName="View Testimonial"
            to="/admin/testimonials"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className=" border-gray-300 border-[1px] px-5 py-2 mt-7 rounded-md"
          // onSubmit={handleBlogFormField}
        >
          <div className="flex items-center justify-between gap-5">
            <Input
              label="Upload Youtube Imbed Link"
              type="text"
              required="required"
              // onChange={handleFileChange}
              // inputRef={ref}
              {...register("videoImbedLink")}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 font-bold text-white uppercase rounded cursor-pointer bg-primary px-7"
          >
            Add
          </button>
        </form>
      </div>
    </RootLayout>
  );
};

export default AddTestimonial;
