import React from "react";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col gap-6 items-center justify-center px-6 min-h-[70vh] text-center">
      <h1 className="text-6xl font-bold text-blue-400 mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-gray-100 mb-2">
        Page Not Found
      </h2>
      <p className="text-gray-400">
        The page you are looking for does not exist.{" "}
        <Link
          to="/"
          className="text-blue-400 hover:text-blue-500 transition-colors duration-300"
        >
          Go to Home
        </Link>
      </p>
    </div>
  );
};

export default NotFoundPage;
