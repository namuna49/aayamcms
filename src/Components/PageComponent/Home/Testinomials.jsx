import React, { useState, useRef } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdEdit } from "react-icons/md";
import { BsImages } from "react-icons/bs";
import JoditEditor from "jodit-react";

const validationSchema = Yup.object({
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  position: Yup.string()
    .required("Position is required")
    .min(2, "Position must be at least 2 characters"),
  role: Yup.string()
    .required("Role is required")
    .min(2, "Role must be at least 2 characters"),
  testomonialimageid: Yup.mixed().required("Image is required"),
});

export default function Testimonials() {
  const { data, loading, error, refetch } = useGetData("testinomials");
  const { post, load: postLoading } = usePostData();
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleteLoading } = useDeleteData();
  const editor = useRef(null);

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await deleteData(`testinomials/${id}`);
        toast.success("Deleted successfully!");
        setTimeout(() => refetch(), 300);
      } catch {
        toast.error("Delete failed!");
      }
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData("testinomials", editItem.id, values, () => {
        toast.success("Updated successfully!");
        setEditItem(null);
        setShowForm(false);
        resetForm();
        setTimeout(() => refetch(), 300);
      });
    } catch {
      toast.error("Update failed!");
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("testinomials", values, resetForm);
      toast.success("Created successfully!");
      setShowForm(false);
      setTimeout(() => refetch(), 300);
    } catch {
      toast.error("Create failed!");
    }
  };

  const formFields = [
    { name: "name", label: "Name", type: "text" },
    { name: "position", label: "Position", type: "text" },
    { name: "role", label: "Role", type: "text" },
  ];

  return (
    <div className="w-full py-8">
      <div className="flex gap-8">
        {/* LEFT INFO */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Testimonials
          </h3>
          <p className="text-sm text-gray-600">
            Add or edit testimonials with name, position, role, and feedback.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-lg p-6 flex flex-col gap-6">
            {/* FORM SECTION */}
            {(showForm || editItem) && (
              <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <h4 className="text-lg font-semibold mb-3">
                  {editItem ? "Edit Testimonial" : "Add New Testimonial"}
                </h4>

                <Formik
                  enableReinitialize
                  initialValues={{
                    description: editItem ? editItem.description : "",
                    name: editItem ? editItem.name : "",
                    position: editItem ? editItem.position : "",
                    role: editItem ? editItem.role : "",
                    testomonialimageid: editItem
                      ? editItem.testomonialimageid
                      : "",
                    imageUrl: editItem
                      ? editItem.testomonialimageid?.imageurl || ""
                      : "",
                  }}
                  validationSchema={validationSchema}
                  onSubmit={editItem ? handleUpdate : handleCreate}
                >
                  {({ handleSubmit, resetForm, setFieldValue, values }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-4"
                    >
                      {/* IMAGE */}
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Image *
                        </label>
                        <label
                          htmlFor="testimonial-image"
                          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-red-500 transition-colors bg-gray-50 min-h-[120px]"
                        >
                          {values.imageUrl ? (
                            <img
                              src={values.imageUrl}
                              alt="preview"
                              className="w-28 h-28 object-cover rounded-full shadow-md mx-auto"
                            />
                          ) : (
                            <div className="text-center">
                              <BsImages className="text-gray-400 text-3xl mb-2 mx-auto" />
                              <p className="text-gray-500 text-xs">
                                Click to upload
                              </p>
                            </div>
                          )}
                          <input
                            id="testimonial-image"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                setFieldValue("testomonialimageid", file);
                                setFieldValue(
                                  "imageUrl",
                                  URL.createObjectURL(file)
                                );
                              }
                            }}
                          />
                        </label>
                        <ErrorMessage
                          name="testomonialimageid"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      {/* TEXT FIELDS */}
                      {formFields.map((field) => (
                        <div key={field.name} className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            {field.label} *
                          </label>
                          <Field
                            name={field.name}
                            type={field.type}
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                            className="border border-gray-300 px-3 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          />
                          <ErrorMessage
                            name={field.name}
                            component="div"
                            className="text-red-500 text-sm"
                          />
                        </div>
                      ))}

                      {/* DESCRIPTION */}
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Description *
                        </label>
                        <JoditEditor
                          ref={editor}
                          value={values.description}
                          config={{ height: 160, toolbarAdaptive: false }}
                          onBlur={(content) =>
                            setFieldValue("description", content)
                          }
                        />
                        <ErrorMessage
                          name="description"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={postLoading || patchLoading}
                          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-6 rounded-lg disabled:bg-gray-400"
                        >
                          {editItem
                            ? patchLoading
                              ? "Updating..."
                              : "Update"
                            : postLoading
                            ? "Creating..."
                            : "Add"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditItem(null);
                            setShowForm(false);
                            resetForm();
                          }}
                          className="bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold py-2.5 px-6 rounded-lg"
                        >
                          Cancel
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            )}

            {/* TESTIMONIALS GRID */}
            <div>
              <h4 className="text-lg font-semibold mb-3">
                Current Testimonials ({data.length})
              </h4>
              {data.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {data.map((val) => (
                    <div
                      key={val.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200 group relative flex flex-col items-center text-center gap-3"
                    >
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-red-500">
                        {val.testomonialimageid?.imageurl ? (
                          <img
                            src={val.testomonialimageid.imageurl}
                            alt={val.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <BsImages className="text-gray-400 w-full h-full p-4" />
                        )}
                      </div>
                      <h5 className="font-semibold text-gray-800 text-sm">
                        {val.name}
                      </h5>
                      <p className="text-red-600 font-medium text-xs">
                        {val.position}
                      </p>
                      <p className="text-gray-500 text-xs italic">{val.role}</p>
                      <div
                        className="text-gray-600 text-xs line-clamp-3 prose prose-sm"
                        dangerouslySetInnerHTML={{ __html: val.description }}
                      />
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-2">
                        <button
                          onClick={() => {
                            setEditItem(val);
                            setShowForm(true);
                          }}
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-medium px-2 py-1 border border-blue-200 rounded hover:bg-blue-50"
                        >
                          <MdEdit className="text-xs" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(val.id)}
                          disabled={deleteLoading}
                          className="flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium px-2 py-1 border border-red-200 rounded hover:bg-red-50 disabled:opacity-50"
                        >
                          <MdDelete className="text-xs" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
                  <BsImages className="text-gray-300 text-3xl mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">No testimonials found</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Add your first testimonial below
                  </p>
                </div>
              )}
            </div>

            {/* ADD BUTTON */}
            {!showForm && !editItem && (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowForm(true);
                    setEditItem(null);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Add Testimonial
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
