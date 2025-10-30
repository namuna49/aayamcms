import React, { useState } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";
import axios from "axios";

const schema = Yup.object().shape({
  imageids: Yup.array().min(1, "At least one image is required"),
});

export default function Gettoknowimages() {
  const { data, loading, error, refetch } = useGetData("gettoknowimages");
  const { post: postData, load: postLoading } = usePostData();
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { deleteData } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  // Upload image and add to form state
  const handleFileUpload = async (file, setFieldValue, values) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("images", file);

    try {
      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData
      );
      const uploaded = res.data.fileupload;
      if (uploaded?.id) {
        setFieldValue("imageids", [...values.imageids, uploaded.id]);
        setFieldValue("imageUrls", [...values.imageUrls, uploaded.imageurl]);
        toast.success("Image uploaded!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed!");
    }
  };

  // Delete a single image from current form entry
  const handleDeleteImageFromEntry = (index, setFieldValue, values) => {
    const newIds = [...values.imageids];
    const newUrls = [...values.imageUrls];
    newIds.splice(index, 1);
    newUrls.splice(index, 1);
    setFieldValue("imageids", newIds);
    setFieldValue("imageUrls", newUrls);
  };

  // Delete an entry from backend and update UI immediately
  const handleDeleteEntry = async (id) => {
    try {
      await deleteData(`gettoknowimages/${id}`);
      toast.success("Deleted successfully!");
      // Clear edit form if editing deleted item
      if (editItem?.id === id) setEditItem(null);
      // Remove deleted item from UI immediately
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`gettoknowimages/${editItem.id}`, {
        imageid: values.imageids,
      });
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Update failed!");
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await postData("gettoknowimages", { imageid: values.imageids });
      toast.success("Created successfully!");
      resetForm();
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Create failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10 flex-col lg:flex-row">
        <div className="w-full lg:w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Get to Know Images
          </h3>
          <p className="text-sm text-gray-600">
            Upload, edit, and manage multiple get to know images per entry.
          </p>
        </div>

        <div className="w-full lg:w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageids: editItem ? editItem.imageid?.map((i) => i.id) : [],
                imageUrls: editItem
                  ? editItem.imageid?.map((i) => i.imageurl)
                  : [],
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Images *
                    </label>
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrls.length > 0 ? (
                        <div className="flex gap-2 overflow-x-auto w-full h-full p-2">
                          {values.imageUrls.map((url, idx) => (
                            <div key={idx} className="relative">
                              <img
                                src={url}
                                alt="preview"
                                className="h-32 w-32 object-cover rounded"
                              />
                              <div
                                onClick={() =>
                                  handleDeleteImageFromEntry(
                                    idx,
                                    setFieldValue,
                                    values
                                  )
                                }
                                className="absolute top-1 right-1 h-6 w-6 bg-red-600 text-white rounded-full flex items-center justify-center cursor-pointer"
                              >
                                <MdDelete className="text-sm" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-gray-400">
                          <BsImages className="text-5xl mb-2" />
                          <span className="text-sm">Click to upload image</span>
                        </div>
                      )}
                    </label>
                    <input
                      id="image-upload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileUpload(
                          e.target.files[0],
                          setFieldValue,
                          values
                        )
                      }
                    />
                    <ErrorMessage
                      name="imageids"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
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
                        className="bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Existing entries */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-6">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group rounded-md shadow-md p-4 flex flex-col gap-3"
                      >
                        <div className="flex gap-2 overflow-x-auto">
                          {val.imageid?.length > 0 ? (
                            val.imageid.map((img) => (
                              <img
                                key={img.id}
                                src={img.imageurl}
                                alt="Get to know"
                                className="h-32 w-32 object-cover rounded flex-shrink-0"
                              />
                            ))
                          ) : (
                            <BsImages className="text-gray-400 text-5xl m-auto" />
                          )}
                        </div>

                        <div className="flex gap-3 justify-end mt-2">
                          <div
                            onClick={() => handleDeleteEntry(val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded shadow hover:bg-red-50"
                          >
                            <MdDelete />
                          </div>

                          <div
                            onClick={() => setEditItem(val)}
                            className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded shadow hover:bg-blue-50"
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
