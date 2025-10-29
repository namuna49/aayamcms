import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  major: Yup.string().required("Major is required"),
});

export default function CoursesOverview() {
  const { data, loading, error, refetch } = useGetData("courseoverview");
  const { post, load: postLoading } = usePostData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [creating, setCreating] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const courseData = Array.isArray(data)
    ? data
    : data?.results || data?.data || [];

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("courseoverview", values, resetForm);
      toast.success("Course Overview Created!");
      refetch();
      setCreating(false);
    } catch (err) {
      toast.error("Failed to create course overview!");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteData(`courseoverview/${id}`);
      toast.success("Deleted successfully!");
      refetch();
    } catch {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex flex-col gap-8">
        {/* Title Section */}
        <div>
          <h3 className="text-xl font-semibold text-red-600 mb-2">
            Course Overview
          </h3>
          <p className="text-gray-600 text-sm">
            Manage the general description and major areas of study.
          </p>
        </div>

        {/* If No Data → Show Create Form */}
        {courseData.length === 0 ? (
          <div className="bg-white rounded-xl shadow-xl p-8 w-full md:w-3/4 mx-auto">
            <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              Add Course Overview
            </h4>
            <Formik
              initialValues={{ title: "", description: "", major: "" }}
              validationSchema={schema}
              onSubmit={handleCreate}
            >
              {({ handleSubmit, isSubmitting }) => (
                <Form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 text-sm"
                >
                  <div>
                    <label className="font-medium text-gray-700">Title *</label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Enter title (e.g., 'Course Overview')"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 mt-1 outline-none"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-gray-700">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Enter course description..."
                      className="w-full border border-gray-300 rounded-md px-4 py-2 mt-1 outline-none resize-none"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-gray-700">Major *</label>
                    <Field
                      name="major"
                      type="text"
                      placeholder="Enter major subject"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 mt-1 outline-none"
                    />
                    <ErrorMessage
                      name="major"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || postLoading}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-full mt-3 disabled:bg-gray-400"
                  >
                    {isSubmitting || postLoading
                      ? "Creating..."
                      : "Create Course Overview"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        ) : (
          /* Show Display Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseData.map((val) => (
              <div
                key={val.id}
                className="bg-white border border-gray-200 rounded-xl shadow-md p-6 relative group transition-all duration-300 hover:shadow-lg"
              >
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-gray-800">
                    {val.title}
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {val.description}
                  </p>

                  <div className="border-t border-gray-200 pt-3">
                    <div className="text-sm text-red-600 font-medium mb-1">
                      MAJOR
                    </div>
                    <div className="text-sm text-gray-800">• {val.major}</div>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(val.id)}
                  disabled={deleting}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                >
                  <MdDelete />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
