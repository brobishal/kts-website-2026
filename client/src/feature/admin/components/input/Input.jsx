
const Input = ({ label, type, name, required , ...rest}) => {
    return (
        <div className="flex-col w-full my-3">
        <label className="text-black">{label} 
        {/* <span className="pr-3 text-red-500">*</span> */}
        </label>
        <input
        type={type}
        name={name}
        // value={value}
        // onChange={onChange}
        // ref={ref}
        required={required}
        {...rest}
        className="w-full px-3 py-2 bg-white border rounded-md border-primary focus:outline-none placeholder:font-thin placeholder:text-base placeholder:text-gray-300"
      />
        </div>

    );
  };
  
  export default Input;