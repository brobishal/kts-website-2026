import { Link } from "react-router-dom";
import Button from "./button/Button";

const TitleHeader = ({ title, to, btnName }) => {
  return (
    <div className="flex items-center justify-between p-5 bg-accent min-h-[80px] rounded-md">
      <h1 className="text-2xl font-bold text-primary">{title}</h1>
      {title === "Contact" || title === "Users" || title === "Student" || title === "Welcome to Dashboard" ? (
        ""
      ) : (
        <Button to={to} btnName={btnName} className="font-light bg-secondary" />
      )}
    </div>
  );
};

export default TitleHeader;
