const InputFile = ({ label, name, type, ...rest }) => {
  return (
    <div className="flex-col w-full my-3">
      <label htmlFor={name} className="text-black">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        // you can pass this if you want to handle file change outside
        {...rest}
        className="w-full px-3 py-2 border rounded-md text-primary border-primary focus:outline-none placeholder:font-thin placeholder:text-base placeholder:text-gray-300"
      />
    </div>
  );
};

export default InputFile;
