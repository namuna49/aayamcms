import React from "react";
import {
  MdArrowBack,
  MdSchool,
  MdCategory,
  MdDescription,
} from "react-icons/md";

export default function ViewPopularCourse({ course, onClose }) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Course Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="p-6">
            {/* Course Image */}
            <div className="mb-6">
              <div className="w-full aspect-video overflow-hidden rounded-xl bg-gray-100 border border-gray-200">
                {course.imageid?.imageurl ? (
                  <img
                    src={course.imageid.imageurl}
                    alt={course.course}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <MdSchool size={48} />
                    <span className="ml-2 text-lg">No Image Available</span>
                  </div>
                )}
              </div>
            </div>

            {/* Course Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Course Name */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  <MdSchool size={16} />
                  <span>Course Name</span>
                </div>
                <p className="text-lg text-gray-900 font-medium p-3 bg-gray-50 rounded-lg border border-gray-200">
                  {course.course || "—"}
                </p>
              </div>

              {/* Course Type */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  <MdCategory size={16} />
                  <span>Course Type</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {course.coursetype || "—"}
                  </span>
                </div>
              </div>

              {/* Course Title */}
              <div className="lg:col-span-2 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  <MdDescription size={16} />
                  <span>Course Title</span>
                </div>
                <p className="text-lg text-gray-900 p-3 bg-gray-50 rounded-lg border border-gray-200 leading-relaxed">
                  {course.coursetitle || "—"}
                </p>
              </div>

              {/* Course Description */}
              <div className="lg:col-span-2 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  <MdDescription size={16} />
                  <span>Course Description</span>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {course.coursedescription || "No description available."}
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Course ID:</span>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                    {course.id || "—"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">Image ID:</span>
                  <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                    {course.imageid?.id || "No image"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
