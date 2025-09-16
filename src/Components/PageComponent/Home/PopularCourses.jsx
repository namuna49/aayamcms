import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const PopularCourses = () => {
  const validationSchema = Yup.object({
    imageid: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Unsupported file format", (value) => {
        if (!value) return false;
        return (
          value &&
          [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/gif",
            "image/webp",
          ].includes(value.type)
        );
      })
      .test("fileSize", "File too large (max 5MB)", (value) => {
        if (!value) return false;
        return value && value.size <= 5 * 1024 * 1024;
      }),
    course: Yup.string()
      .required("Course is required")
      .min(2, "Course must be at least 2 characters")
      .max(100, "Course must not exceed 100 characters")
      .trim(),
    coursetype: Yup.string()
      .required("Course type is required")
      .min(2, "Course type must be at least 2 characters")
      .max(50, "Course type must not exceed 50 characters")
      .trim(),
    coursetitle: Yup.string()
      .required("Course title is required")
      .min(2, "Course title must be at least 2 characters")
      .max(200, "Course title must not exceed 200 characters")
      .trim(),
    coursedescription: Yup.string()
      .required("Course description is required")
      .min(10, "Course description must be at least 10 characters")
      .max(1000, "Course description must not exceed 1000 characters")
      .trim(),
  });

  const formik = useFormik({
    initialValues: {
      imageid: null,
      course: "",
      coursetype: "",
      coursetitle: "",
      coursedescription: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("imageid", file);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Course Form</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="imageid"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Image *
          </label>
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                formik.touched.imageid && formik.errors.imageid
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg
                  className="w-8 h-8 mb-4 text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-gray-500">
                  PNG, JPG, GIF, WEBP (MAX. 5MB)
                </p>
              </div>
              <input
                id="dropzone-file"
                name="imageid"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                onBlur={formik.handleBlur}
                className="hidden"
              />
            </label>
          </div>

          {formik.values.imageid && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-700">
                Selected:{" "}
                <span className="font-medium">
                  {formik.values.imageid.name}
                </span>
              </p>
            </div>
          )}

          {formik.touched.imageid && formik.errors.imageid && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.imageid}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="course"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Course *
          </label>
          <input
            type="text"
            id="course"
            name="course"
            value={formik.values.course}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              formik.touched.course && formik.errors.course
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter course name"
          />
          {formik.touched.course && formik.errors.course && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.course}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="coursetype"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Course Type *
          </label>
          <input
            type="text"
            id="coursetype"
            name="coursetype"
            value={formik.values.coursetype}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              formik.touched.coursetype && formik.errors.coursetype
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter course type (e.g., Online, Offline, Hybrid)"
          />
          {formik.touched.coursetype && formik.errors.coursetype && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.coursetype}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="coursetitle"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Course Title *
          </label>
          <input
            type="text"
            id="coursetitle"
            name="coursetitle"
            value={formik.values.coursetitle}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              formik.touched.coursetitle && formik.errors.coursetitle
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter course title"
          />
          {formik.touched.coursetitle && formik.errors.coursetitle && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.coursetitle}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="coursedescription"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Course Description *
          </label>
          <textarea
            id="coursedescription"
            name="coursedescription"
            value={formik.values.coursedescription}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            rows={4}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2  ${
              formik.touched.coursedescription &&
              formik.errors.coursedescription
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter course description"
          />
          {formik.touched.coursedescription &&
            formik.errors.coursedescription && (
              <div className="mt-1 text-sm text-red-600">
                {formik.errors.coursedescription}
              </div>
            )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="px-6 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {formik.isSubmitting ? "Saving..." : "Save Course"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PopularCourses;
