import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  imageid: Yup.mixed().required("Image is required"),
});

export default function Gettoknowimages() {
  const { data, loading, error, refetch } = useGetData("gettoknowimages");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`gettoknowimages/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      } else {
        formData.append("imageid", values.imageid);
      }

      await patchData(`gettoknowimages/${editItem.id}`, formData);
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

      if (values.imageid instanceof File) {
        formData.append("image", values.imageid);
      }

      await postWithFormData("gettoknowimages", formData, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  // Custom function to handle FormData POST requests
  const postWithFormData = async (url, formData, resetForm) => {
    try {
      const response = await fetch(
        `https://sitebackend.aayamglobal.com/${url}`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      resetForm();
      return result;
    } catch (error) {
      console.error("FormData POST error:", error);
      throw error;
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Get to Know Images
          </h3>
          <p className="text-sm text-gray-600">
            Upload and manage get to know images.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: editItem ? editItem.imageid?.id || "" : "",
                imageUrl: editItem ? editItem.imageid?.imageurl || "" : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload */}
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
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-gray-400">
                          <BsImages className="text-5xl mb-2" />
                          <span className="text-sm">Click to upload image</span>
                        </div>
                      )}
                    </label>
                    <input
                      id="image-upload"
                      name="imageid"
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
                    <p className="text-xs text-gray-500 mt-1">
                      {values.imageid instanceof File
                        ? "New image selected for upload"
                        : "Upload an image"}
                    </p>
                  </div>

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

                  <div className="grid grid-cols-4 gap-5 mt-6">
                    {data.map((val, i) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md shadow-md flex flex-col items-center justify-center p-4"
                      >
                        <div className="w-full h-32 mb-3 flex items-center justify-center rounded overflow-hidden">
                          {val.imageid?.imageurl ? (
                            <img
                              src={val.imageid.imageurl}
                              alt="Get to know"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <BsImages className="text-gray-400 text-3xl" />
                          )}
                        </div>

                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                          <div
                            onClick={() => handleDelete(val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                          >
                            <MdDelete />
                          </div>

                          <div
                            onClick={() => setEditItem(val)}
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
