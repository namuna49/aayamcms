import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import {
  MdDelete,
  MdCloudUpload,
  MdCalendarToday,
  MdEdit,
} from "react-icons/md";

const schema = Yup.object().shape({
  blogtitle: Yup.string().required("Blog title is required"),
  description: Yup.string().required("Description is required"),
  blogname: Yup.string().required("Author name is required"),
  blogdate: Yup.string().required("Publish date is required"),
  categoryStatusid: Yup.number().required("Category ID is required"),
  image: Yup.mixed()
    .test("fileSize", "File too large", (value) => {
      if (!value) return true;
      return value.size <= 10 * 1024 * 1024;
    })
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return true;
      return [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ].includes(value.type);
    }),
});

export default function BlogsandUpdates() {
  const { data, loading, error, refetch } = useGetData("blogsandupdates");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const blogsData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`blogs/${id}`);
      toast.success("Blog deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleImageChange = (event, setFieldValue) => {
    const file = event.currentTarget.files[0];
    if (file) {
      setFieldValue("image", file);

      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e, setFieldValue) => {
    e.preventDefault();
    setDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith("image/")) {
        setFieldValue("image", file);

        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviewImage(e.target.result);
        };
        reader.readAsDataURL(file);
      } else {
        toast.error("Please drop an image file");
      }
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    const formData = new FormData();
    formData.append("blogtitle", values.blogtitle);
    formData.append("description", values.description);
    formData.append("blogname", values.blogname);
    formData.append("blogdate", values.blogdate);
    formData.append("categoryStatusid", values.categoryStatusid);
    if (values.image) {
      formData.append("image", values.image);
    }

    try {
      if (editItem) {
        await patch("blogs", editItem.id, formData);
        setEditItem(null);
        toast.success("Blog updated successfully!");
      } else {
        await post("blogs", formData);
        toast.success("Blog created successfully!");
      }
      setPreviewImage(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Operation failed!");
    }
  };

  // Category options based on categoryStatusid
  const categoryOptions = [
    { id: 1, name: "all" },
    { id: 2, name: "KitchenArts" },
    { id: 3, name: "FieldVisit" },
    { id: 4, name: "Housekeeping" },
  ];

  const getCategoryName = (categoryId) => {
    const category = categoryOptions.find((cat) => cat.id === categoryId);
    return category ? category.name : "Unknown";
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Blogs Management
          </h3>
          <p className="text-sm text-gray-600">
            Manage blog posts with images, titles, descriptions, and categories.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                blogtitle: editItem ? editItem.blogtitle : "",
                description: editItem ? editItem.description : "",
                blogname: editItem ? editItem.blogname : "",
                blogdate: editItem ? editItem.blogdate : "",
                categoryStatusid: editItem ? editItem.categoryStatusid : "",
                image: null,
              }}
              validationSchema={schema}
              onSubmit={handleSubmit}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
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
                      as="textarea"
                      name="description"
                      rows="4"
                      placeholder="Enter blog description"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Author Name */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Author Name *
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

                    {/* Publish Date */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Publish Date *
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
                  </div>

                  {/* Category */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Category *
                    </label>
                    <Field
                      as="select"
                      name="categoryStatusid"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    >
                      <option value="">Select Category</option>
                      {categoryOptions.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="categoryStatusid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Blog Image
                    </label>

                    <div
                      className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer
                        ${
                          dragOver
                            ? "border-blue-400 bg-blue-50"
                            : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                        }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, setFieldValue)}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageChange(e, setFieldValue)}
                        className="hidden"
                        id="blog-image-upload"
                      />
                      <label
                        htmlFor="blog-image-upload"
                        className="cursor-pointer flex flex-col items-center justify-center"
                      >
                        {previewImage ? (
                          <div className="mb-4">
                            <img
                              src={previewImage}
                              alt="Preview"
                              className="w-32 h-32 object-cover rounded-lg mx-auto border"
                            />
                            <p className="text-sm text-green-600 mt-2">
                              Image selected ✓
                            </p>
                          </div>
                        ) : editItem && editItem.blogimageid?.url ? (
                          <div className="mb-4">
                            <img
                              src={editItem.blogimageid.url}
                              alt="Current"
                              className="w-32 h-32 object-cover rounded-lg mx-auto border"
                            />
                            <p className="text-sm text-gray-600 mt-2">
                              Current image
                            </p>
                          </div>
                        ) : (
                          <>
                            <MdCloudUpload className="text-4xl text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600 mb-1">
                              Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                              PNG, JPG, JPEG, GIF up to 10MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>

                    <ErrorMessage
                      name="image"
                      component="div"
                      className="text-red-500 text-sm mt-2"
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
                        onClick={() => {
                          setEditItem(null);
                          setPreviewImage(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>

            {/* Blogs List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {blogsData.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
                >
                  {/* Blog Image */}
                  <div className="aspect-video w-full overflow-hidden bg-gray-100">
                    {blog.blogimageid?.url ? (
                      <img
                        src={blog.blogimageid.url}
                        alt={blog.blogtitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                        <MdCloudUpload size={48} />
                      </div>
                    )}
                  </div>

                  {/* Blog Content */}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-bold text-gray-800 line-clamp-2">
                        {blog.blogtitle}
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                      {blog.description}
                    </p>

                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <span>By: {blog.blogname}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MdCalendarToday size={12} />
                        <span>
                          {new Date(blog.blogdate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
                        {getCategoryName(blog.categoryStatusid)}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="h-8 w-8 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded-full shadow transition-colors"
                    >
                      <MdDelete size={16} />
                    </button>

                    <button
                      onClick={() => {
                        setEditItem(blog);
                        if (blog.blogimageid?.url) {
                          setPreviewImage(blog.blogimageid.url);
                        }
                      }}
                      className="h-8 w-8 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center rounded-full shadow transition-colors"
                    >
                      <MdEdit size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {blogsData.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4"></div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No Blogs Found
                </h3>
                <p className="text-gray-500">
                  No blog posts have been created yet. Create your first blog
                  above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
