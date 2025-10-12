import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  subtitle: Yup.string().required("Subtitle is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function OurPartners() {
  const { data, loading, error, refetch } = useGetData("ourpartners");
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      toast.error("Delete functionality requires DELETE hook");
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = (values, { resetForm }) => {
    if (editItem) {
      toast.success("Update functionality requires PATCH hook");
      setEditItem(null);
    } else {
      toast.success("Create functionality requires POST hook");
    }
    resetForm();
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Partners Section
          </h3>
          <p className="text-sm text-gray-600">
            Manage partners section content including subtitle, title, and
            description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                subtitle: editItem ? editItem.subtitle : "",
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Subtitle Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Subtitle *
                    </label>
                    <Field
                      name="subtitle"
                      type="text"
                      placeholder="Enter subtitle"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="subtitle"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Title Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Title *
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Enter title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Description Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      placeholder="Enter description"
                      rows={4}
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem ? "Update" : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">
                      Current Partners Data
                    </h4>
                    <div className="space-y-4">
                      {data.map((val, i) => (
                        <div
                          key={val.id || i}
                          className="bg-gray-100 group relative overflow-clip 
                            w-full rounded-md font-semibold shadow-md p-6"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="text-lg font-bold text-gray-800">
                                  {val.title}
                                </div>
                                <div className="text-sm text-gray-600 italic">
                                  {val.subtitle}
                                </div>
                              </div>
                              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div
                                  onClick={() => handleDelete(val.id)}
                                  className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                                >
                                  <MdDelete />
                                </div>
                                <div
                                  onClick={() => setEditItem(val)}
                                  className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded text-sm"
                                >
                                  Edit
                                </div>
                              </div>
                            </div>
                            <div className="text-sm text-gray-700 mt-2">
                              {val.description}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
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
