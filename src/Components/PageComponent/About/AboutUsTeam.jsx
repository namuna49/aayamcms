import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const schema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  facebooklink: Yup.string().url("Must be a valid URL"),
  instagramlink: Yup.string().url("Must be a valid URL"),
  linkedinlink: Yup.string().url("Must be a valid URL"),
  imageid: Yup.mixed().required("Profile image is required"),
});

export default function AboutUsTeams() {
  const { data, loading, error, refetch } = useGetData("aboutusteams");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Handle different data structures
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
      console.error("Delete error:", err);
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("description", values.description);
      formData.append("facebooklink", values.facebooklink);
      formData.append("instagramlink", values.instagramlink);
      formData.append("linkedinlink", values.linkedinlink);

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      } else if (values.imageid) {
        formData.append("imageid", values.imageid);
      }

      await patchData(`aboutusteams/${editItem.id}`, formData);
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
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("description", values.description);
      formData.append("facebooklink", values.facebooklink);
      formData.append("instagramlink", values.instagramlink);
      formData.append("linkedinlink", values.linkedinlink);

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      }

      await post("aboutusteams", formData, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    { name: "name", label: "Name", type: "text" },
    { name: "position", label: "Position", type: "text" },
    { name: "description", label: "Description", type: "text" },
    { name: "facebooklink", label: "Facebook Link", type: "url" },
    { name: "instagramlink", label: "Instagram Link", type: "url" },
    { name: "linkedinlink", label: "LinkedIn Link", type: "url" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            About Us Teams
          </h3>
          <p className="text-sm text-gray-600">
            Manage team members with image, personal details, and social links.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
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
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Profile Image *
                    </label>
                    <label
                      htmlFor="team-image"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl" />
                      )}
                    </label>
                    <input
                      id="team-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("imageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />
                    <ErrorMessage
                      name="imageid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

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

                  <div className="grid grid-cols-1 gap-5 mt-6">
                    {teamData.map((item) => (
                      <div
                        key={item.id}
                        className="border border-gray-200 group relative overflow-clip 
                          w-full rounded-lg font-semibold shadow-md p-6"
                      >
                        <div className="flex gap-6">
                          <div className="w-1/4">
                            <img
                              src={item.imageid?.imageurl}
                              alt={item.name}
                              className="w-full h-40 object-cover rounded-md"
                            />
                          </div>
                          <div className="w-3/4 flex flex-col gap-3">
                            <h3 className="text-lg font-bold text-gray-800">
                              {item.name}
                            </h3>
                            <p className="text-sm text-red-600 font-medium">
                              {item.position}
                            </p>
                            <p className="text-sm text-gray-700">
                              {item.description}
                            </p>
                            <div className="flex gap-4 mt-2">
                              {item.facebooklink && (
                                <a
                                  href={item.facebooklink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline text-sm"
                                >
                                  Facebook
                                </a>
                              )}
                              {item.instagramlink && (
                                <a
                                  href={item.instagramlink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-pink-600 hover:underline text-sm"
                                >
                                  Instagram
                                </a>
                              )}
                              {item.linkedinlink && (
                                <a
                                  href={item.linkedinlink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-800 hover:underline text-sm"
                                >
                                  LinkedIn
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-5 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded shadow-md border"
                          >
                            <MdDelete />
                          </button>

                          <button
                            onClick={() => setEditItem(item)}
                            className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded shadow-md border"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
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
