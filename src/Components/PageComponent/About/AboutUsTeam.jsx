import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { BsImages } from "react-icons/bs";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const TeamSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  facebooklink: Yup.string().url("Must be a valid URL"),
  instagramlink: Yup.string().url("Must be a valid URL"),
  linkedinlink: Yup.string().url("Must be a valid URL"),
  imageid: Yup.mixed().required("Profile image is required"),
});

const formFields = [
  { name: "name", label: "Name", type: "text" },
  { name: "position", label: "Position", type: "text" },
  { name: "description", label: "Description", type: "text" },
  { name: "facebooklink", label: "Facebook Link", type: "url" },
  { name: "instagramlink", label: "Instagram Link", type: "url" },
  { name: "linkedinlink", label: "LinkedIn Link", type: "url" },
];

export default function AboutUsTeams() {
  const { data, loading, error, refetch } = useGetData("aboutusteams");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const getTeamData = () => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (data.results && Array.isArray(data.results)) return data.results;
    if (data.data && Array.isArray(data.data)) return data.data;
    if (typeof data === "object" && data.id) return [data];
    return [];
  };
  const teamData = getTeamData();

  const handleDelete = async (id) => {
    try {
      await deleteData(`aboutusteams/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        if (key !== "imageUrl") formData.append(key, values[key]);
      });

      if (editItem) {
        await patchData(`aboutusteams/${editItem.id}`, formData);
        toast.success("Team updated successfully!");
      } else {
        await post("aboutusteams", formData, resetForm);
        toast.success("Team created successfully!");
      }

      setEditItem(null);
      setImagePreview(null);
      setShowForm(false);
      resetForm();
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error(editItem ? "Update failed!" : "Create failed!");
      console.error(err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            About Us - Teams
          </h3>
          <p className="text-sm text-gray-600">
            Manage team members including their profile images, positions, and
            social links.
          </p>
        </div>

        <div className="w-[75%]">
          {/* Team List - Always Visible */}
          <div className="w-full bg-white rounded-xl shadow-xl p-6">
            <h4 className="text-lg font-semibold mb-6">Current Team Members</h4>

            {teamData.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No team members found. Add one below.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6">
                {teamData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 group relative overflow-clip 
                      w-full rounded-lg shadow-sm p-6 border border-gray-200"
                  >
                    <div className="flex flex-col items-center text-center">
                      {/* Image */}
                      <img
                        src={item.imageid?.imageurl}
                        alt={item.name}
                        className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-white shadow-md"
                      />

                      {/* Position */}
                      <div className="text-sm text-red-600 font-medium mb-2">
                        {item.position}
                      </div>

                      {/* Social Media Links */}
                      <div className="flex gap-4 mt-2">
                        {item.facebooklink && (
                          <a
                            href={item.facebooklink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                          </a>
                        )}
                        {item.instagramlink && (
                          <a
                            href={item.instagramlink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-pink-600 hover:text-pink-800 transition-colors"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.22 14.815 3.73 13.664 3.73 12.367s.49-2.448 1.396-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.906.875 1.396 2.026 1.396 3.323s-.49 2.448-1.396 3.323c-.875.807-2.026 1.297-3.323 1.297z" />
                            </svg>
                          </a>
                        )}
                        {item.linkedinlink && (
                          <a
                            href={item.linkedinlink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-800 hover:text-blue-900 transition-colors"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                          </a>
                        )}
                      </div>

                      {/* Edit/Delete Buttons - Show on Hover */}
                      <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => handleDelete(item.id)}
                          disabled={deleting}
                          className="h-7 w-7 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>

                        <button
                          onClick={() => {
                            setEditItem(item);
                            setImagePreview(item.imageid?.imageurl || null);
                            setShowForm(true);
                          }}
                          className="h-7 px-3 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium text-xs rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Button - Always at Bottom */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setShowForm(true)}
                className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-8 rounded-full"
              >
                Add Team Member
              </button>
            </div>
          </div>

          {/* Form Modal - Only shows when Add/Edit is clicked */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-300 bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold">
                    {editItem ? "Edit Team Member" : "Add New Team Member"}
                  </h3>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditItem(null);
                      setImagePreview(null);
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <Formik
                  enableReinitialize
                  initialValues={{
                    imageid: editItem?.imageid?.id || "",
                    imageUrl: editItem?.imageid?.imageurl || "",
                    name: editItem?.name || "",
                    position: editItem?.position || "",
                    description: editItem?.description || "",
                    facebooklink: editItem?.facebooklink || "",
                    instagramlink: editItem?.instagramlink || "",
                    linkedinlink: editItem?.linkedinlink || "",
                  }}
                  validationSchema={TeamSchema}
                  onSubmit={handleSubmit}
                >
                  {({ handleSubmit, setFieldValue, values, resetForm }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-4"
                    >
                      {/* Image Upload */}
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Profile Image *
                        </label>
                        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                          {imagePreview || values.imageUrl ? (
                            <img
                              src={imagePreview || values.imageUrl}
                              alt="preview"
                              className="w-32 h-32 object-cover rounded-lg mb-4 shadow-md"
                            />
                          ) : (
                            <BsImages className="text-gray-300 text-4xl mb-4" />
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                setFieldValue("imageid", file);
                                setImagePreview(URL.createObjectURL(file));
                              }
                            }}
                            className="hidden"
                            id="team-image"
                          />
                          <label
                            htmlFor="team-image"
                            className="text-gray-500 cursor-pointer"
                          >
                            {imagePreview || values.imageUrl
                              ? "Change Image"
                              : "Upload Image"}
                          </label>
                        </div>
                        <ErrorMessage
                          name="imageid"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      {/* Dynamic Fields */}
                      {formFields.map((field, i) => (
                        <div key={i} className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            {field.label} {!field.name.includes("link") && "*"}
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

                      {/* Buttons */}
                      <div className="flex gap-3 pt-4">
                        <button
                          type="submit"
                          disabled={postLoading || patchLoading}
                          className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-8 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {editItem
                            ? patchLoading
                              ? "Updating..."
                              : "Update Team Member"
                            : postLoading
                            ? "Creating..."
                            : "Add Team Member"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowForm(false);
                            setEditItem(null);
                            setImagePreview(null);
                            resetForm();
                          }}
                          className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                        >
                          Cancel
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
