import ktsLogo from "../assets/logo/kts-logo.svg";
import { useForm } from "react-hook-form";
import { userLogin } from "../services/userServices";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { userForgotPassword } from "../services/userServices";
const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
       await userForgotPassword(data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen ">
      <h2 className="mt-10 text-3xl uppercase md:text-4xl text-primary">
        Forgot Password
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}  className="xl:w-[30%] md:w-[50%] w-full max-sm:px-10 py-10 ">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <label className="text-lg ">Email</label>
            <input
              type="text"
              name="email"
              placeholder="please enter your email"
              required
              {...register("email", { required: true })}
              className="px-3 py-2 border-[0.5px] rounded border-primary focus:outline-none placeholder:text-gray-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 font-bold text-white uppercase rounded cursor-pointer bg-secondary px-7 hover:bg-[#2b3990]"
          >
            Forgot Password
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
