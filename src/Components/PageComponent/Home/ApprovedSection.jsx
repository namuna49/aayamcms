import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const ApprovedSection = () => {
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
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      subtitle: "",
      description: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Approved Section
      </h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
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
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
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
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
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
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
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

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="px-6 py-2 bg-red-700 text-white font-medium rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {formik.isSubmitting ? "Saving..." : "Save Approved Section"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApprovedSection;
