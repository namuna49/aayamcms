import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import usePostData from "../../../lib/PostData";
import { BsImages, BsArrowLeft } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const schema = Yup.object().shape({
  course: Yup.string().required("Course name is required"),
  coursetype: Yup.string().required("Course type is required"),
  coursetitle: Yup.string().required("Course title is required"),
  coursedescription: Yup.string().required("Course description is required"),
  courseimageid: Yup.mixed().required("Course image is required"),
});

const AddPopularCourse = () => {
  const { post } = usePostData();
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate("/courses")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors bg-white rounded-lg shadow-sm border border-gray-200 px-4 py-2 hover:shadow-md"
            >
              <BsArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Courses</span>
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Add New Course
            </h1>
            <p className="text-gray-600">
              Create a new popular course for your institution
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <Formik
              initialValues={{
                course: "",
                coursetype: "",
                coursetitle: "",
                coursedescription: "",
                courseimageid: null,
              }}
              validationSchema={schema}
              onSubmit={async (values, { resetForm }) => {
                try {
                  const formData = new FormData();
                  formData.append("course", values.course);
                  formData.append("coursetype", values.coursetype);
                  formData.append("coursetitle", values.coursetitle);
                  formData.append(
                    "coursedescription",
                    values.coursedescription
                  );
                  formData.append("image", values.courseimageid);

                  await post("popularcourses", formData);

                  toast.success("Course added successfully!");
                  resetForm();
                  setPreview(null);
                  navigate("/courses");
                } catch (err) {
                  console.error(err);
                  toast.error("Failed to add course!");
                }
              }}
            >
              {({ setFieldValue, isSubmitting }) => (
                <Form className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Course Name *
                      </label>
                      <Field
                        name="course"
                        type="text"
                        placeholder="e.g., Computer Science, Business Administration"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                      />
                      <ErrorMessage
                        name="course"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-900">
                        Course Type *
                      </label>
                      <Field
                        name="coursetype"
                        as="select"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white"
                      >
                        <option value="">Select Course Type</option>
                        <option value="Technical">Technical</option>
                        <option value="General">General</option>
                        <option value="Professional">Professional</option>
                        <option value="Vocational">Vocational</option>
                      </Field>
                      <ErrorMessage
                        name="coursetype"
                        component="div"
                        className="text-red-600 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Title *
                    </label>
                    <Field
                      name="coursetitle"
                      type="text"
                      placeholder="e.g., Bachelor of Computer Science, MBA Program"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400"
                    />
                    <ErrorMessage
                      name="coursetitle"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Description *
                    </label>
                    <Field
                      name="coursedescription"
                      as="textarea"
                      rows="6"
                      placeholder="Provide a comprehensive description of the course, including key features, learning outcomes, and benefits..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-white placeholder-gray-400 resize-vertical"
                    />
                    <ErrorMessage
                      name="coursedescription"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-gray-900">
                      Course Image *
                    </label>

                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 transition-all duration-200 hover:border-red-400 bg-gray-50/50">
                      <div className="text-center">
                        {preview ? (
                          <div className="space-y-4">
                            <div className="flex justify-center">
                              <img
                                src={preview}
                                alt="Course preview"
                                className="h-48 w-48 object-cover rounded-xl shadow-md border border-gray-200"
                              />
                            </div>
                            <div className="flex gap-3 justify-center">
                              <label
                                htmlFor="courseimageid"
                                className="cursor-pointer flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-red-700 transition-all font-medium"
                              >
                                <BsImages className="w-4 h-4" />
                                <span>Change Image</span>
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setPreview(null);
                                  setFieldValue("courseimageid", null);
                                }}
                                className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2.5 rounded-xl shadow hover:bg-gray-600 transition-all font-medium"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="flex justify-center">
                              <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center">
                                <BsImages className="w-8 h-8 text-red-600" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-gray-600 font-medium">
                                Upload course image
                              </p>
                              <p className="text-sm text-gray-500">
                                PNG, JPG, JPEG up to 10MB
                              </p>
                            </div>
                            <label
                              htmlFor="courseimageid"
                              className="cursor-pointer inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-xl shadow hover:bg-red-700 transition-all font-medium"
                            >
                              <BsImages className="w-4 h-4" />
                              <span>Choose Image</span>
                            </label>
                          </div>
                        )}

                        <input
                          id="courseimageid"
                          name="courseimageid"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files[0];
                            if (file) {
                              setFieldValue("courseimageid", file);
                              setPreview(URL.createObjectURL(file));
                            }
                          }}
                        />
                      </div>
                    </div>
                    <ErrorMessage
                      name="courseimageid"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4 pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all text-white font-semibold py-3.5 px-8 rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Creating Course...
                        </>
                      ) : (
                        "Create Course"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate("/courses")}
                      className="bg-gray-500 hover:bg-gray-600 transition-all text-white font-semibold py-3.5 px-8 rounded-xl shadow-md"
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPopularCourse;
