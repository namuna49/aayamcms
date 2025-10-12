import React, { useState, useRef } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const schema = Yup.object().shape({
  imageid: Yup.mixed().required("Image is required"),
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
});

export default function TakeActionNow() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("takeactionnow");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`takeactionnow/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`takeactionnow/${editItem.id}`, values);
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
      await post("takeactionnow", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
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
            Take Action Now
          </h3>
          <p className="text-sm text-gray-600">
            Enter the title, subtitle, image, and description for the Take
            Action Now section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: editItem?.imageid?.id || "",
                imageUrl: editItem?.imageid?.url || "",
                title: editItem?.title || "",
                subtitle: editItem?.subtitle || "",
                description: editItem?.description || "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Image *
                    </label>
                    <label
                      htmlFor="image-upload"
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
                      id="image-upload"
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

                  {/* Description Field with Jodit Editor */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onBlur={(newContent) =>
                        setFieldValue("description", newContent)
                      }
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Submit Buttons */}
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

                  {/* Display Existing Items */}
                  <div className="grid grid-cols-1 gap-5 mt-6">
                    {data.map((item) => (
                      <div
                        key={item.id}
                        className="border border-gray-200 group relative overflow-clip 
                          w-full rounded-lg font-semibold shadow-md p-6"
                      >
                        <div className="flex gap-6">
                          {/* Image */}
                          <div className="w-1/4">
                            <img
                              src={item.imageid?.url}
                              alt={item.title}
                              className="w-full h-40 object-cover rounded-md"
                            />
                          </div>

                          {/* Content */}
                          <div className="w-3/4">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-3">
                              {item.subtitle}
                            </p>
                            <div
                              className="text-sm text-gray-700 prose prose-sm max-w-none"
                              dangerouslySetInnerHTML={{
                                __html: item.description,
                              }}
                            />
                          </div>
                        </div>

                        {/* Action Buttons */}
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
