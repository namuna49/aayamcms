import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdLocationOn, MdLink } from "react-icons/md";

const schema = Yup.object().shape({
  mapurl: Yup.string()
    .url("Must be a valid URL")
    .required("Map URL is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function ContactInfo() {
  const { data, loading, error, refetch } = useGetData("contactinfo");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const contactData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`contactinfo/${id}`);
      toast.success("Contact info deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editItem) {
        await patch("contactinfo", editItem.id, values);
        setEditItem(null);
        toast.success("Contact info updated successfully!");
      } else {
        await post("contactinfo", values);
        toast.success("Contact info created successfully!");
      }
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Information
          </h3>
          <p className="text-sm text-gray-600">
            Manage contact information including map URLs, titles, and
            descriptions.
          </p>
          <div className="mt-4 text-xs text-gray-500 space-y-1 bg-gray-50 p-3 rounded">
            <p>
              <strong>Schema Fields:</strong>
            </p>
            <p>• mapurl (string)</p>
            <p>• title (string)</p>
            <p>• description (string)</p>
          </div>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                mapurl: editItem ? editItem.mapurl : "",
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Map URL */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Map URL *
                    </label>
                    <Field
                      name="mapurl"
                      type="url"
                      placeholder="https://maps.google.com/..."
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="mapurl"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Title */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Title *
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Enter location title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Enter location description or address"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Loading..."
                        : "Submit"}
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
                </Form>
              )}
            </Formik>

            {/* Contact Info List */}
            <div className="grid grid-cols-1 gap-6 mt-6">
              {contactData.map((contact) => (
                <div
                  key={contact.id}
                  className="bg-gray-50 group relative overflow-hidden rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Map Preview */}
                    <div className="lg:w-1/2">
                      <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden border">
                        {contact.mapurl ? (
                          <iframe
                            src={contact.mapurl}
                            className="w-full h-full"
                            title={contact.title}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <MdLocationOn size={48} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Contact Details */}
                    <div className="lg:w-1/2 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 mb-2">
                          {contact.title}
                        </h4>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {contact.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <MdLink size={16} />
                        <a
                          href={contact.mapurl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline truncate"
                        >
                          {contact.mapurl}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>

                    <button
                      onClick={() => setEditItem(contact)}
                      className="h-8 w-16 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded shadow transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {contactData.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <div className="text-gray-400 text-6xl mb-4">📍</div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Contact Information
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  No contact information has been added yet. Add your first
                  contact entry above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
