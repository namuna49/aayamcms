import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Label = () => {
  const validationSchema = Yup.object({
    count: Yup.number()
      .required("Count is required")
      .min(0, "Count cannot be negative")
      .max(1000000, "Count is too large")
      .integer("Count must be a whole number")
      .typeError("Count must be a valid number"),
    label: Yup.string()
      .required("Label is required")
      .min(2, "Label must be at least 2 characters")
      .max(100, "Label must not exceed 100 characters")
      .trim(),
  });

  const formik = useFormik({
    initialValues: {
      count: "",
      label: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Label Count</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="count"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Count *
          </label>
          <input
            type="number"
            id="count"
            name="count"
            value={formik.values.count}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            min="0"
            step="1"
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              formik.touched.count && formik.errors.count
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter count (whole number)"
          />
          {formik.touched.count && formik.errors.count && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.count}
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="label"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Label *
          </label>
          <input
            type="text"
            id="label"
            name="label"
            value={formik.values.label}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              formik.touched.label && formik.errors.label
                ? "border-red-500"
                : "border-gray-300"
            }`}
            placeholder="Enter label"
          />
          {formik.touched.label && formik.errors.label && (
            <div className="mt-1 text-sm text-red-600">
              {formik.errors.label}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="px-6 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {formik.isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Label;
