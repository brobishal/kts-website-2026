import { useForm } from "react-hook-form";
import { userLogin } from "../services/userServices";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Login = () => {
  const {
    register,
    handleSubmit,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await userLogin(data, navigate);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen gap-2 ">
      <h2 className="text-3xl uppercase md:mt-10 md:text-4xl text-primary">
        Login
      </h2>
      <p className="py-2 font-extralight text-primary">
        Sign in and start managing your candidates!
      </p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="xl:w-[30%] md:w-[50%] w-full max-sm:px-10 py-10 border border-primary p-10  rounded bg-primary "
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <label className="text-lg text-secondary ">Email</label>
            <input
              type="text"
              name="email"
              {...register("email", { required: true })}
              className="px-3 py-2 border-[0.5px] rounded border-white text-white focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-lg text-secondary ">Password</label>
            <input
              type="text"
              name="password"
              {...register("password", { required: true })}
              className="px-3 py-2 border-[0.5px] rounded border-white text-white focus:outline-none"
            />{" "}
          </div>
          <Link to="/admin/forgot-password" className="underline text-primary">
            Forgot Password
          </Link>
          <button
            type="submit"
            className="w-full py-2 font-bold text-white uppercase rounded cursor-pointer bg-secondary px-7 hover:bg-[#2b3990]"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
