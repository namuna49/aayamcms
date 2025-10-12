import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";
import useGetData from "../../../lib/GetDatas";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
});

export default function MileStone() {
  const { data, loading, error } = useGetData("aboutusmilestone");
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

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
    { name: "description", label: "Description", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">Milestone</h3>
          <p className="text-sm text-gray-600">
            Manage Milestone content including title, subtitle, and description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                subtitle: editItem ? editItem.subtitle : "",
                description: editItem ? editItem.description : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm capitalize font-medium text-gray-700">
                        {field.label} *
                      </label>
                      <Field
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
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
                                <div className="text-sm text-red-600 font-medium mt-1">
                                  {val.subtitle}
                                </div>
                                <div className="text-sm text-gray-700 mt-2">
                                  {val.description}
                                </div>
                              </div>
                              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button
                                  type="button"
                                  onClick={() => handleDelete(val.id)}
                                  className="h-8 w-8 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                                >
                                  <MdDelete />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditItem(val)}
                                  className="h-8 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded text-sm"
                                >
                                  Edit
                                </button>
                              </div>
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
