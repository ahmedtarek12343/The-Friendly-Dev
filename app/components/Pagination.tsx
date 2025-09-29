import React from "react";

const Pagination = ({
  totalPages,
  currentPage,
  setCurrentPage,
}: {
  totalPages: number;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) => {
  if (totalPages <= 1) return null;
  else {
    return (
      <div className="flex justify-center gap-2 mt-8 py-5">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-3 py-1 rounded cursor-pointer ${
              currentPage === index + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-200"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    );
  }
};

export default Pagination;
