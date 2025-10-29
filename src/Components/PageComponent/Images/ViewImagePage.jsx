import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdArrowBack } from "react-icons/md";

export default function ViewImagePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.image) {
    navigate("/images");
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <button
        onClick={() => navigate("/images")}
        className="self-start mb-4 flex items-center gap-2 px-4 py-2 bg-gray-400 text-white rounded-full hover:bg-gray-500"
      >
        <MdArrowBack /> Back
      </button>

      <img
        src={state.image.imageurl}
        alt="Full View"
        className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-lg"
      />
    </div>
  );
}
