import { Link } from "react-router-dom";

export default function Button({ className, btnName, path, type }) {
  return (
    <Link to={path}>
      <button
        type={type}
        className={`w-fit text-white rounded-lg text-base uppercase hover:cursor-pointer ${className}`}
      >
        {btnName}
      </button>
    </Link>
  );
}
