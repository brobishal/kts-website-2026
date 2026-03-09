const Input = ({ type, className, placeholder, ...rest }) => {
  return (
    <input
      type={type}
  className={`rounded py-3 px-3 border border-gray-300 focus:outline-none focus:ring-0 focus:border-[#fda92f] ${className} ${placeholder}`}
      {...rest} 
    />
  );
};

export default Input;
