import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { useForm } from "react-hook-form";
import Input from "../../components/common/input/Input";
import { createContact } from "../../services/contactServices";

const formFields = [
  { label: "Name", type: "text", name: "name", required: true },
  { label: "Email", type: "email", name: "email", required: true },
  { label: "Subject", type: "text", name: "subject", required: true },
]

const FormSection = () => {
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
      await createContact(data);
      reset();
    } catch (err) {
      console.error("Failed to submit contact form:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid w-full h-auto grid-cols-1 gap-10 bg-white md:gap-20 lg:grid-cols-7 xl:gap-28 padding-xy">
      {/* Left info section */}
      <div className="col-span-3 py-10 text-secondary">
        <h2 className="mb-6 text-4xl font-bold uppercase text-primary md:text-5xl">
          GET in touch
        </h2>
        <p className="text-base font-light leading-9 text-black md:text-lg">
          We’re here to assist with all your commercial collection needs.
          Please use the form below to contact us via email.
        </p>

        <div className="mt-12 md:text-lg">
          <div className="flex flex-col gap-5 font-light">
            <div className="flex gap-3">
              <FaPhone className="text-3xl text-secondary" />
              <div className="flex flex-col gap-7 text-primary md:flex-row">
                <p className="flex flex-col">
                  <span>+977 9851319345,</span>
                  <span>+977 9851353765</span>
                </p>
                <p className="flex flex-col">
                  <span>+01 5912297</span>
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <MdEmail className="text-3xl text-secondary" />
              <p className="text-primary">info@ktsnepal.com</p>
            </div>

            <div className="flex gap-3">
              <FaMapMarkerAlt className="text-3xl text-secondary" />
              <p className="text-primary">Sukedhara, Kathmandu</p>
            </div>
          </div>
        </div>
      </div>
      {/* Right form section */}
      <form
        className="flex flex-col h-full col-span-4 gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        {formFields.map(({ label, type, name, required }) => (
          <div key={name} className="flex flex-col gap-2">
            <label className="text-black">{label}</label>
            <Input
              type={type}
              className="px-3 text-gray-900 border-1 border-primary"
              {...register(name, { required })}
            />
            {errors[name] && (
              <span className="text-red-400">This field is required.</span>
            )}
          </div>
        ))}

        <div className="flex flex-col gap-2">
          <label className="text-black">Message</label>
          <textarea
            className="px-3 text-gray-900 rounded py-7 border-1 border-primary focus:outline-none focus:ring-0"
            rows={4}
            {...register("message", { required: true })}
          />
          {errors.message && (
            <span className="text-red-400">This field is required.</span>
          )}
          
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-3 text-base text-white uppercase rounded-lg w-fit hover:cursor-pointer bg-secondary disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default FormSection;
