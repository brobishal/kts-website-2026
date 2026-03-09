import { useState } from "react";
import Input from "../../components/common/input/Input";
import { useForm } from "react-hook-form";
import { createStudent } from "../../services/studentServices";

const courses = [
  "Cookery",
  "Bakery",
  "Barista",
  "Housekeeping",
  "F&B Service",
  "Mixology",
  "Caregivers",
  "Personal Care Assistants (PCA)",
  "Aged Care workers",
  "Personal Support Workers (PSW)",
];

const RegistrationSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      await createStudent(data);
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <div className="flex flex-col flex-1 px-10 lg:px-20 py-14 md:py-18 lg:py-28 max-w-[900px] rounded-md">
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold rounded md:text-5xl">
            Register Now
          </h2>
          <p className="font-light leading-7">
            Ready to join? Fill out the form below to register for your course.
            We'll contact you soon with the next steps.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-10 mt-10 p-7 bg-[#2b3990] rounded-md"
        >
          <div className="flex flex-col gap-2 mt-10">
            <label>Full Name</label>
            <Input
              type="text"
              placeholder="Full Name"
              // className="w-full text-white rounded-none border-b-1"
                className="px-3 py-2 w-full text-gray-900 border border-white focus:border-[#fda92f] focus:ring-[#fda92f] focus:ring-1 focus:outline-none"

              {...register("name", {
                required: "Full Name is required", minLength: {
                  value: 6, message: "Name must be at least 6 characters"
                }
              })}
            />
            {errors.name && (
              <span className="text-red-400">{errors.name.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2 my-1">
            <Input
              type="email"
              placeholder="Email"
                className="px-3 py-2 w-full text-gray-900 border border-white focus:border-[#fda92f] focus:ring-[#fda92f] focus:ring-1 focus:outline-none"
              {...register("email", {
                required: "Email is required", pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address"
                }
              })}
            />
            {errors.email && (
              <span className="text-red-400">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2 my-1">
            <Input
              type="text"
              placeholder="Phone"
                className="px-3 py-2 w-full text-gray-900 border border-white focus:border-[#fda92f] focus:ring-[#fda92f] focus:ring-1 focus:outline-none"
              {...register("phone", {
                required: "Phone is required", pattern: {
                  value: /^\+?[0-9]{7,15}$/,
                  message: "Invalid phone number"
                }
              })}
            />
            {errors.phone && (
              <span className="text-red-400">{errors.phone.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2 my-1">
            <Input
              type="text"
              placeholder="Address"
                className="px-3 py-2 w-full text-gray-900 border border-white focus:border-[#fda92f] focus:ring-[#fda92f] focus:ring-1 focus:outline-none"
              {...register("address", { required: "Address is required", })}
            />
            {errors.address && (
              <span className="text-red-400">{errors.address.message}</span>
            )}
          </div>

          {/* Course selection */}
          <div className="flex flex-col gap-2">
            <select
                className="px-3 py-2 w-full text-gray-900 border border-white focus:border-[#fda92f] focus:ring-[#fda92f] focus:ring-1 focus:outline-none"
              {...register("courseName", { required: "Course is required" })}
            >
              <option value="">Select a course</option>
              {courses.map((course, index) => (
                <option key={index} value={course} className="text-primary">
                  {course}
                </option>
              ))}
            </select>
            {errors.courseName && (
              <span className="text-red-400">{errors.courseName.message}</span>
            )}

          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-3 text-base text-white uppercase border-2 rounded-lg w-fit border-secondary bg-secondary hover-stroke-secondary disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Apply Now"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationSection;
