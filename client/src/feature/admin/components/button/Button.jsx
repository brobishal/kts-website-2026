import { Link } from "react-router-dom";

const Button = ({ btnName, to, className, type}) => {
  return (
    <button
      type={type}
      className={`px-5 py-2 text-white rounded-2xl bg-primary ${className}`}
      >
    <Link
      to={to}
    >
       {btnName}
    </Link>
    </button>
  );
};

export default Button;
