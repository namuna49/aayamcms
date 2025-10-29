import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdEdit } from "react-icons/md";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  logoimageid: Yup.mixed().required("Logo image is required"),
});

export default function OurPartnersLogos() {
  const { data, loading, error, refetch } = useGetData("ourpartnerslogos");
  const { post, load: postLoading } = usePostData();
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleteLoading } = useDeleteData();

  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this logo?")) {
      try {
        await deleteData(`ourpartnerslogos/${id}`);
        toast.success("Deleted successfully!");
        setTimeout(() => refetch(), 300);
      } catch (err) {
        toast.error("Delete failed!");
      }
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData("ourpartnerslogos", editItem.id, values, () => {
        toast.success("Updated successfully!");
        setEditItem(null);
        setShowForm(false);
        resetForm();
        setTimeout(() => refetch(), 300);
      });
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("ourpartnerslogos", values, resetForm);
      toast.success("Created successfully!");
      setShowForm(false);
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Our Partners Logos
          </h3>
          <p className="text-sm text-gray-600">
            Upload and manage partner company logos.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {/* FORM SECTION */}
            {(showForm || editItem) && (
              <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-gray-50">
                <h4 className="text-lg font-semibold mb-4">
                  {editItem ? "Edit Partner Logo" : "Add New Partner Logo"}
                </h4>
                <Formik
                  enableReinitialize
                  initialValues={{
                    logoimageid: editItem ? editItem.logoimageid : "",
                    imageUrl: editItem
                      ? editItem.logoimageid?.imageurl || ""
                      : "",
                  }}
                  validationSchema={schema}
                  onSubmit={editItem ? handleUpdate : handleCreate}
                >
                  {({ values, setFieldValue, handleSubmit, resetForm }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Partner Logo *
                        </label>

                        <label
                          htmlFor="logoimageid"
                          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-red-500 transition-colors bg-gray-50"
                        >
                          {values.imageUrl ? (
                            <div className="text-center">
                              <img
                                src={values.imageUrl}
                                alt="preview"
                                className="w-32 h-32 object-contain rounded-lg mb-4 shadow-md mx-auto"
                              />
                              <span className="text-red-600 font-medium text-sm">
                                Click to change image
                              </span>
                            </div>
                          ) : (
                            <div className="text-center">
                              <BsImages className="text-gray-400 text-4xl mb-3 mx-auto" />
                              <p className="text-gray-500 text-sm mb-1">
                                Click to upload logo
                              </p>
                              <p className="text-gray-400 text-xs">
                                Recommended: 200x200px
                              </p>
                            </div>
                          )}
                        </label>

                        <input
                          id="logoimageid"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              setFieldValue("logoimageid", file);
                              setFieldValue(
                                "imageUrl",
                                URL.createObjectURL(file)
                              );
                            }
                          }}
                        />

                        <ErrorMessage
                          name="logoimageid"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={postLoading || patchLoading}
                          className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-8 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {editItem
                            ? patchLoading
                              ? "Updating..."
                              : "Update Logo"
                            : postLoading
                            ? "Creating..."
                            : "Add Logo"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditItem(null);
                            setShowForm(false);
                            resetForm();
                          }}
                          className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-lg"
                        >
                          Cancel
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            )}

            {/* LOGOS GRID */}
            <div>
              <h4 className="text-lg font-semibold mb-4">
                Current Partner Logos ({data.length})
              </h4>

              {data.length > 0 ? (
                <div className="grid grid-cols-4 gap-6">
                  {data.map((val, i) => (
                    <div
                      key={val.id || i}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200 group relative"
                    >
                      <div className="flex flex-col items-center justify-center gap-3">
                        {val.logoimageid?.imageurl ? (
                          <img
                            src={val.logoimageid.imageurl}
                            alt="Partner Logo"
                            className="h-24 w-24 object-contain"
                          />
                        ) : (
                          <BsImages className="text-gray-300 text-4xl" />
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button
                            onClick={() => {
                              setEditItem(val);
                              setShowForm(true);
                            }}
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium px-3 py-1 border border-blue-200 rounded hover:bg-blue-50"
                          >
                            <MdEdit className="text-xs" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(val.id)}
                            disabled={deleteLoading}
                            className="flex items-center gap-1 text-red-600 hover:text-red-700 text-sm font-medium px-3 py-1 border border-red-200 rounded hover:bg-red-50 disabled:opacity-50"
                          >
                            <MdDelete className="text-xs" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                  <BsImages className="text-gray-300 text-4xl mx-auto mb-3" />
                  <p className="text-gray-500">No partner logos found</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Add your first partner logo using the button below
                  </p>
                </div>
              )}
            </div>

            {/* ADD BUTTON AT BOTTOM */}
            {!showForm && !editItem && (
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowForm(true);
                    setEditItem(null);
                  }}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Add Partner Logo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
