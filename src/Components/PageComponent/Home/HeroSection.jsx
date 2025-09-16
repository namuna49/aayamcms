import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const HeroSection = () => {
  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(2, "Title must be at least 2 characters")
      .max(100, "Title must not exceed 100 characters"),
    subtitle: Yup.string()
      .required("Subtitle is required")
      .min(2, "Subtitle must be at least 2 characters")
      .max(200, "Subtitle must not exceed 200 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters")
      .max(1000, "Description must not exceed 1000 characters"),
    herosectionimageid: Yup.mixed()
      .required("Image is required")
      .test("fileType", "Unsupported file format", (value) => {
        if (!value) return false;
        return (
          value &&
          ["image/jpeg", "image/png", "image/jpg", "image/gif"].includes(
            value.type
          )
        );
      })
      .test("fileSize", "File too large (max 10MB)", (value) => {
        if (!value) return false;
        return value && value.size <= 10 * 1024 * 1024; // 10MB
      }),
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      subtitle: "",
      description: "",
      herosectionimageid: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("herosectionimageid", file);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Hero Section Form
      </h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        {/* Title Field */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 ${
              formik.touched.title && formik.errors.title
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter title"
          />
          {formik.touched.title && formik.errors.title && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.title}
            </div>
          )}
        </div>

        {/* Subtitle Field */}
        <div>
          <label
            htmlFor="subtitle"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Subtitle *
          </label>
          <input
            type="text"
            id="subtitle"
            name="subtitle"
            value={formik.values.subtitle}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 ${
              formik.touched.subtitle && formik.errors.subtitle
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter subtitle"
          />
          {formik.touched.subtitle && formik.errors.subtitle && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.subtitle}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            rows={4}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 ${
              formik.touched.description && formik.errors.description
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter description"
          />
          {formik.touched.description && formik.errors.description && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.description}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="herosectionimageid"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Hero Section Image *
          </label>
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                formik.touched.herosectionimageid &&
                formik.errors.herosectionimageid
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
                  PNG, JPG, GIF (MAX. 10MB)
                </p>
              </div>
              <input
                id="dropzone-file"
                name="herosectionimageid"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                onBlur={formik.handleBlur}
                className="hidden"
              />
            </label>
          </div>

          {formik.values.herosectionimageid && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-700">
                Selected:{" "}
                <span className="font-medium">
                  {formik.values.herosectionimageid.name}
                </span>
              </p>
            </div>
          )}

          {formik.touched.herosectionimageid &&
            formik.errors.herosectionimageid && (
              <div className="mt-1 text-sm text-red-600">
                {formik.errors.herosectionimageid}
              </div>
            )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="px-6 py-2 bg-red-700 text-white font-medium rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {formik.isSubmitting ? "Saving..." : "Save Hero Section"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroSection;
