import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  blogtitle: Yup.string().required("Blog title is required"),
  description: Yup.string().required("Description is required"),
  blogname: Yup.string().required("Author/Blog name is required"),
  blogdate: Yup.string().required("Date is required"),
  categoryStatusid: Yup.number()
    .typeError("Category must be a number")
    .required("Category is required"),
  blogimageid: Yup.mixed().required("Image is required"),
});

export default function BlogAndUpdates() {
  const { data, loading, error, refetch } = useGetData("blogsandupdates");
  const { deleteData } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  /** ---------- CREATE ---------- **/
  const handleCreate = async (values, { resetForm }) => {
    try {
      setLoadingAction(true);
      const formData = new FormData();
      formData.append("blogtitle", values.blogtitle);
      formData.append("description", values.description);
      formData.append("blogname", values.blogname);
      formData.append("blogdate", values.blogdate);
      formData.append("categoryStatusid", values.categoryStatusid);
      formData.append("image", values.blogimageid);

      const res = await fetch(
        "https://sitebackend.aayamglobal.com/blogsandupdates",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Failed to create");
      toast.success("Created successfully!");
      resetForm();
      setPreview(null);
      refetch();
    } catch (err) {
      console.error("Create error:", err);
      toast.error("Create failed!");
    } finally {
      setLoadingAction(false);
    }
  };

  /** ---------- UPDATE ---------- **/
  const handleUpdate = async (values, { resetForm }) => {
    try {
      setLoadingAction(true);
      const formData = new FormData();
      formData.append("blogtitle", values.blogtitle);
      formData.append("description", values.description);
      formData.append("blogname", values.blogname);
      formData.append("blogdate", values.blogdate);
      formData.append("categoryStatusid", values.categoryStatusid);

      if (values.blogimageid instanceof File) {
        formData.append("image", values.blogimageid);
      }

      const res = await fetch(
        `https://sitebackend.aayamglobal.com/blogsandupdates/${editItem.id}`,
        {
          method: "PATCH",
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Failed to update");
      toast.success("Updated successfully!");
      resetForm();
      setEditItem(null);
      setPreview(null);
      refetch();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed!");
    } finally {
      setLoadingAction(false);
    }
  };

  /** ---------- DELETE ---------- **/
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      await deleteData(`blogsandupdates/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Sidebar Info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Blog and Updates
          </h3>
          <p className="text-sm text-gray-600">
            Manage blogs with title, description, author, date, category, and
            image.
          </p>
        </div>

        {/* Main Form */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                blogtitle: editItem?.blogtitle || "",
                description: editItem?.description || "",
                blogname: editItem?.blogname || "",
                blogdate: editItem?.blogdate || "",
                categoryStatusid: editItem?.categoryStatusid || "",
                blogimageid: editItem?.blogimageid?.id || "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Blog Title */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Blog Title *
                    </label>
                    <Field
                      name="blogtitle"
                      type="text"
                      placeholder="Enter blog title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="blogtitle"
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
                      name="description"
                      as="textarea"
                      placeholder="Enter description"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 h-24"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Author */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Blog Author *
                    </label>
                    <Field
                      name="blogname"
                      type="text"
                      placeholder="Enter author name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="blogname"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Date */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Date *
                    </label>
                    <Field
                      name="blogdate"
                      type="date"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="blogdate"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Category */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Category ID *
                    </label>
                    <Field
                      name="categoryStatusid"
                      type="number"
                      placeholder="Enter category ID"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="categoryStatusid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Image */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Blog Image *
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.currentTarget.files[0];
                        setFieldValue("blogimageid", file);
                        setPreview(file ? URL.createObjectURL(file) : null);
                      }}
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    {preview && (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-32 h-32 object-cover mt-2 rounded"
                      />
                    )}
                    {!preview && editItem?.blogimageid?.imageurl && (
                      <img
                        src={editItem.blogimageid.imageurl}
                        alt="Current"
                        className="w-32 h-32 object-cover mt-2 rounded"
                      />
                    )}
                    <ErrorMessage
                      name="blogimageid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={loadingAction}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {loadingAction
                        ? editItem
                          ? "Updating..."
                          : "Creating..."
                        : editItem
                        ? "Update"
                        : "Create"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditItem(null);
                          resetForm();
                          setPreview(null);
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Display All Blogs */}
                  <div className="grid grid-cols-3 gap-5 mt-6">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md shadow-md flex flex-col"
                      >
                        <div className="h-32 bg-gray-300 flex items-center justify-center text-gray-600 text-sm">
                          {val.blogimageid?.imageurl ? (
                            <img
                              src={val.blogimageid.imageurl}
                              alt={val.blogtitle}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            "No Image"
                          )}
                        </div>

                        <div className="p-3 flex flex-col gap-2">
                          <h4 className="text-md font-semibold text-gray-800">
                            {val.blogtitle}
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-3">
                            {val.description}
                          </p>
                          <span className="text-xs text-gray-500">
                            {val.blogname} •{" "}
                            {new Date(val.blogdate).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-gray-600 font-medium">
                            Category: {val.categoryStatusid}
                          </span>
                        </div>

                        {/* Edit / Delete Buttons */}
                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                          <div
                            onClick={() => handleDelete(val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                          >
                            <MdDelete />
                          </div>

                          <div
                            onClick={() => {
                              setEditItem(val);
                              setPreview(null);
                            }}
                            className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded"
                          >
                            Edit
                          </div>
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
