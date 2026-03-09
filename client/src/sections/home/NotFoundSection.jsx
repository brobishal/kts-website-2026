import Button from "../../components/common/buttons/Button";
import { Link } from "react-router-dom";
const NotFoundSection = () => {
  return (
    <section className="w-full h-screen p-20">
      <div className="flex flex-col items-center justify-center h-full text-center gap-7">
        <h2 className="text-[50px] font-light uppercase md:text-5xl text-primary ">
          404 - Page Not Found
        </h2>
        <p className="font-light opacity-70">
          Oops! The page you’re looking for doesn’t exist.
        </p>
        <Link to="/">
          <Button btnName="GO Back" className="py-2 bg-secondary px-7" />
        </Link>
      </div>
    </section>
  );
};

export default NotFoundSection;
