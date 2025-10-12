import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import { BsImages } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
});

export default function OurVision() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("ourvision");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Handle image upload separately
  const handleImageUpload = async (file) => {
    if (!file) return null;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "https://sitebackend.aayamglobal.com/imageupload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      if (response.ok && result.id) {
        toast.success("Image uploaded successfully!");
        return { id: result.id };
      } else {
        toast.error("Upload failed!");
        return null;
      }
    } catch (err) {
      toast.error("Error uploading image!");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteData(`ourvision/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      let imageData = editItem?.imageid || {};

      // If new file is selected, upload it first
      if (selectedFile) {
        const uploadedImage = await handleImageUpload(selectedFile);
        if (!uploadedImage) return; // Stop if upload failed
        imageData = uploadedImage;
      }

      const payload = {
        imageid: imageData,
        title: values.title,
        description: values.description,
      };

      await patchData(`ourvision/${editItem.id}`, payload);
      toast.success("Updated successfully!");
      setEditItem(null);
      setSelectedFile(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      // Upload image first if file is selected
      let imageData = {};
      if (selectedFile) {
        const uploadedImage = await handleImageUpload(selectedFile);
        if (!uploadedImage) return; // Stop if upload failed
        imageData = uploadedImage;
      }

      const payload = {
        imageid: imageData,
        title: values.title,
        description: values.description,
      };

      await post("ourvision", payload, resetForm);
      toast.success("Created successfully!");
      setSelectedFile(null);
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [{ name: "title", label: "Title", type: "text" }];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Our Vision Section
          </h3>
          <p className="text-sm text-gray-600">
            Enter the title, image, and description for the vision section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem?.title || "",
                description: editItem?.description || "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Image {!editItem && "*"}
                    </label>
                    <label
                      htmlFor="vision-image"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {selectedFile ? (
                        <img
                          src={URL.createObjectURL(selectedFile)}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : editItem?.imageid?.url ? (
                        <img
                          src={editItem.imageid.url}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center">
                          <BsImages className="text-gray-300 text-5xl mb-2" />
                          <span className="text-sm text-gray-500">
                            {uploading ? "Uploading..." : "Upload Image"}
                          </span>
                        </div>
                      )}
                    </label>
                    <input
                      id="vision-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setSelectedFile(file);
                        }
                      }}
                    />
                    {!editItem && !selectedFile && (
                      <div className="text-red-500 text-sm">
                        Image is required
                      </div>
                    )}
                  </div>

                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        {field.label} *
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

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading || uploading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {uploading
                        ? "Uploading..."
                        : editItem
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
                          setSelectedFile(null);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 mt-6">
                    {data.map((item) => (
                      <div
                        key={item.id}
                        className="border border-gray-200 group relative overflow-clip 
                          w-full rounded-lg font-semibold shadow-md p-6"
                      >
                        <div className="flex gap-6">
                          <div className="w-1/3">
                            {item.imageid?.url && (
                              <img
                                src={item.imageid.url}
                                alt={item.title}
                                className="w-full h-40 object-cover rounded-md"
                              />
                            )}
                          </div>
                          <div className="w-2/3 flex flex-col gap-3">
                            <h3 className="text-lg font-bold text-gray-800">
                              {item.title}
                            </h3>
                            <div
                              className="text-sm text-gray-700 prose prose-sm max-w-none"
                              dangerouslySetInnerHTML={{
                                __html: item.description,
                              }}
                            />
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
                            onClick={() => {
                              setEditItem(item);
                              setSelectedFile(null);
                            }}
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
