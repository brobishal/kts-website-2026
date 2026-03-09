export const Search = ({ handleSubmit, register, onSubmit }) => {
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-[700px] mx-auto mb-10"
    >
      <div className="relative">
        <input
          type="search"
          className="w-full py-4 pl-6 pr-12 text-lg transition duration-300 bg-transparent rounded-md shadow-sm border-1 placeholder:text-slate-400 text-slate-700 border-primary ease focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Search..."
          {...register("searchQuery", { required: true })}
        />
        <button
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded bg-primary p-1.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          type="submit"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-8 h-8"
          >
            <path
              fillRule="evenodd"
              d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </form>
  );
};
