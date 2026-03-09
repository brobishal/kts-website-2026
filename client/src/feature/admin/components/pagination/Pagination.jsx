const Pagination = ({ totalPages, page, handlePageChange, setPageNumber }) => {
  const handleNextPage = () => {
    if (page < totalPages) {
      setPageNumber((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPageNumber((prev) => prev - 1);
    }
  };

  return (
    <>
      {totalPages > 1 && 
      <div className="flex items-center justify-center gap-10 py-10 text-white">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className={`py-2 px-5 bg-primary cursor-pointer ${
            page === 1 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Prev
        </button>
        <div className="flex gap-2 ">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`h-10 w-10 flex justify-center items-center ${
                page === index + 1
                  ? "bg-primary text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <button
          onClick={handleNextPage}
          disabled={page === totalPages}
          className={`py-2 px-5 bg-primary cursor-pointer ${
            page === totalPages ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Next
        </button>
      </div>
}
    </>
  );
};

export default Pagination;
