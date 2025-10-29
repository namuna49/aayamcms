import React from "react";
import { MdClose } from "react-icons/md";

export default function ViewPopularCourse({ course, onClose }) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 rounded-xl shadow-lg p-6 relative overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        >
          <MdClose size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-4">{course.course}</h2>

        <div className="flex gap-6 mb-4">
          <div className="w-1/3">
            <img
              src={course.courseimageid?.imageurl}
              alt={course.course}
              className="w-full h-32 object-cover rounded-md"
            />
          </div>
          <div className="w-2/3 flex flex-col gap-2">
            <p>
              <span className="font-semibold">Type: </span>
              {course.coursetype}
            </p>
            <p>
              <span className="font-semibold">Title: </span>
              {course.coursetitle}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold mb-2">Description:</h3>
          <div
            className="text-gray-700"
            dangerouslySetInnerHTML={{ __html: course.coursedescription }}
          />
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-6 rounded-full"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
