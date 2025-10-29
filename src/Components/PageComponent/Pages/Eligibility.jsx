import React, { useState, useRef } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";
import axios from "axios";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  topimageid: Yup.mixed().required("Top image is required"),
});

export default function Eligibility() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData(
    "eligibilityherosection"
  );
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`eligibilityherosection/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Delete failed!");
      console.error("Delete error:", err);
    }
  };

  const handleFileUpload = async (file, setFieldValue) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => setPreviewImage(e.target.result);
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const response = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const uploaded = response.data.fileupload;
      if (uploaded && uploaded.id) {
        setFieldValue("topimageid", uploaded.id);
        toast.success("Image uploaded successfully!");
      } else throw new Error("Invalid upload response");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Image upload failed!");
      setPreviewImage(null);
    } finally {
      setUploadLoading(false);
    }
  };

  const getImageUrl = (img) => {
    if (!img) return null;
    if (typeof img === "object" && img.imageurl) return img.imageurl;
    if (typeof img === "string" && img.startsWith("http")) return img;
    return null;
  };

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      description: values.description,
      topimageid: { id: values.topimageid },
    };

    try {
      if (editItem) {
        await patchData(`eligibilityherosection/${editItem.id}`, payload);
        toast.success("Updated successfully!");
      } else {
        await post("eligibilityherosection", payload);
        toast.success("Created successfully!");
      }

      setShowForm(false);
      setEditItem(null);
      setPreviewImage(null);
      resetForm();
      setTimeout(() => refetch(), 400);
    } catch (err) {
      toast.error("Action failed!");
      console.error("Error:", err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Eligibility Section
          </h3>
          <p className="text-sm text-gray-600">
            Update title, top image, and description in the eligibility section.
          </p>
        </div>

        {/* Right Panel */}
        <div className="w-[75%] flex flex-col gap-6">
          {/* Data Cards */}
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h4 className="text-lg font-semibold">Eligibility Entries</h4>
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  setEditItem(null);
                  setPreviewImage(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-full"
              >
                {showForm ? "Close Form" : "Add New"}
              </button>
            </div>

            {data && data.length > 0 ? (
              data.map((item) => {
                const imageUrl = getImageUrl(item.topimageid);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center gap-4">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt="top"
                          className="w-20 h-20 object-cover rounded-lg shadow-sm"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                          <BsImages className="text-gray-400" />
                        </div>
                      )}
                      <div>
                        <h4 className="font-medium text-gray-800">
                          {item.title}
                        </h4>
                        <div
                          className="text-sm text-gray-500 line-clamp-1 max-w-lg"
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditItem(item);
                          setPreviewImage(getImageUrl(item.topimageid));
                          setShowForm(true);
                        }}
                        className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-full"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        disabled={deleting}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                      >
                        <MdDelete size={18} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-500 text-sm text-center py-4">
                No records found.
              </p>
            )}
          </div>

          {/* Form Section */}
          {showForm && (
            <div className="bg-white rounded-xl shadow-xl p-6">
              <Formik
                enableReinitialize
                initialValues={{
                  topimageid: editItem?.topimageid?.id || "",
                  title: editItem?.title || "",
                  description: editItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ handleSubmit, resetForm, setFieldValue, values }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Image Upload */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Top Image *
                      </label>
                      <label
                        htmlFor="file-upload"
                        className={`cursor-pointer border-2 border-dashed transition-colors h-48 flex items-center justify-center rounded-lg overflow-hidden bg-gray-50 ${
                          uploadLoading
                            ? "border-yellow-400"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        {uploadLoading ? (
                          <div className="flex flex-col items-center gap-2">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                            <span className="text-sm text-gray-600">
                              Uploading...
                            </span>
                          </div>
                        ) : previewImage ? (
                          <img
                            src={previewImage}
                            alt="preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-gray-400">
                            <BsImages className="text-5xl" />
                            <span className="text-sm">Upload Top Image</span>
                          </div>
                        )}
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) handleFileUpload(file, setFieldValue);
                          e.target.value = "";
                        }}
                        disabled={uploadLoading}
                      />
                      <ErrorMessage
                        name="topimageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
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
                        placeholder="Enter title"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* Description */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <div className="border border-gray-300 rounded-md overflow-hidden">
                        <JoditEditor
                          ref={editor}
                          value={values.description}
                          onBlur={(newContent) =>
                            setFieldValue("description", newContent)
                          }
                          config={{
                            height: 250,
                            buttons: [
                              "bold",
                              "italic",
                              "underline",
                              "ul",
                              "ol",
                              "link",
                              "undo",
                              "redo",
                            ],
                          }}
                        />
                      </div>
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-3 mt-4">
                      <button
                        type="submit"
                        disabled={postLoading || patchLoading}
                        className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-full"
                      >
                        {editItem
                          ? patchLoading
                            ? "Updating..."
                            : "Update"
                          : postLoading
                          ? "Saving..."
                          : "Submit"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditItem(null);
                          resetForm();
                        }}
                        className="px-5 py-2 bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
