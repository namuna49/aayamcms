import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  major: Yup.string().required("Major is required"),
});

export default function CourseOverview() {
  const { data, loading, error, refetch } = useGetData("courseoverview");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const courseData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`courseoverview/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`courseoverview/${editItem.id}`, values);
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("courseoverview", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Enter title like 'COURSE OVERVIEW'",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter detailed course description",
      rows: 4,
    },
    {
      name: "major",
      label: "Major/Subject",
      type: "text",
      placeholder: "Enter major like 'Front Office Operation'",
    },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Course Overview
          </h3>
          <p className="text-sm text-gray-600">
            Manage the course overview section including title, description, and
            majors/subjects.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
                major: editItem ? editItem.major : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm capitalize font-medium text-gray-700">
                        {field.label} *
                      </label>
                      {field.type === "textarea" ? (
                        <Field
                          as="textarea"
                          name={field.name}
                          placeholder={field.placeholder}
                          rows={field.rows}
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                        />
                      ) : (
                        <Field
                          name={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
                      )}
                      <ErrorMessage
                        name={field.name}
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  ))}

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Creating..."
                        : "Create"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Display Data - Updated to match Milestone styling */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current Course Overviews
                    </h4>
                    <div className="grid grid-cols-1 gap-5">
                      {courseData.map((val) => (
                        <div
                          key={val.id}
                          className="bg-gray-100 group relative overflow-clip 
                            w-full rounded-lg shadow-md p-6 border border-gray-200"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div className="w-full">
                                <div className="text-lg font-bold text-gray-800 mb-2">
                                  {val.title}
                                </div>
                                <div className="text-sm text-gray-700 mb-3 line-clamp-3">
                                  {val.description}
                                </div>
                                <div className="border-t pt-3">
                                  <div className="text-sm text-red-600 font-medium mb-1">
                                    MAJORS
                                  </div>
                                  <div className="text-sm text-gray-700">
                                    • {val.major}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons - Same as Milestone */}
                          <div className="flex gap-3 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button
                              onClick={() => handleDelete(val.id)}
                              disabled={deleting}
                              className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                            >
                              <MdDelete />
                            </button>

                            <button
                              onClick={() => setEditItem(val)}
                              className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium text-sm rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {courseData.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No course overview added yet. Create your first entry
                        above.
                      </div>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
