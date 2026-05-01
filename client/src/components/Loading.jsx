import React, { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useLocation } from "react-router-dom";

const Loading = () => {
  const { navigate } = useAppContext();
  const { search } = useLocation();

  const query = new URLSearchParams(search);
  const nextUrl = query.get("next");

  useEffect(() => {
    if (nextUrl) {
      const timer = setTimeout(() => {
        navigate(`/${nextUrl}`);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [nextUrl, navigate]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Spinner */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>

      {/* Text */}
      <p className="mt-6 text-lg font-medium text-gray-700 animate-pulse">
        Loading, please wait...
      </p>

      <p className="text-sm text-gray-500 mt-1">Preparing your experience 🚀</p>
    </div>
  );
};

export default Loading;
