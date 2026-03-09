import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

export const Pagination = ({ pageNumber, setPageNumber, totalPages }) => {
  function previousHandler() {
    if (pageNumber > 1) {
      setPageNumber((prev) => prev - 1);
    }
  }

  function nextHandler() {
    if (pageNumber < totalPages) {
      setPageNumber((prev) => prev + 1);
    }
  }

  return (
    <>
      {totalPages >0 && (
        <div className="flex items-center justify-center mt-10 mb-10 font-bold text-gray-500 md:gap-6">
          <IoIosArrowBack
            className={`text-3xl rounded-md cursor-pointer  ${
              pageNumber === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={previousHandler}
          />
          {/* {pagination.map((item) => (
            <p
              className={`  w-[40px] h-[30px] flex justify-center items-center ${
                item.class
              } rounded ${
                item.value === pageNumber ? "bg-primary text-white" : ""
              }`}
            >
              {item.value}
            </p>
          ))} */}

          <div className="flex gap-5 ">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={`h-10 w-10 flex justify-center items-center ${
                  pageNumber === index + 1
                    ? "bg-primary text-white"
                    : "bg-gray-300 text-black"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <IoIosArrowForward
            className={`text-3xl rounded-md cursor-pointer ${
              pageNumber === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={nextHandler}
          />
        </div>
      )}
    </>
  );
};
