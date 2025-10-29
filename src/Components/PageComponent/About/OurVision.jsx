import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import axios from "axios";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function OurVisionHero() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("ourvision");
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { post: postData, load: postLoading } = usePostData();
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null); // store {id, url}

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const visionItem = data?.[0] || null;

  // Upload image to backend
  const handleFileUpload = async (file, setFieldValue) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("images", file);

    try {
      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData
      );
      const uploaded = res.data.fileupload;
      setFieldValue("imageid", uploaded?.id || "");
      setFieldValue("imageUrl", uploaded?.imageurl || "");
      setUploadedImage({ id: uploaded?.id, url: uploaded?.imageurl });
      toast.success("Image uploaded successfully!");
    } catch {
      toast.error("Image upload failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      description: values.description,
      imageid: uploadedImage || visionItem?.imageid || null,
    };

    try {
      if (visionItem) {
        await patchData(`ourvision/${visionItem.id}`, payload);
        toast.success("Vision updated successfully!");
      } else {
        await postData("ourvision", payload);
        toast.success("Vision created successfully!");
      }
      setShowUpdateForm(false);
      setSelectedFile(null);
      setUploadedImage(null);
      refetch();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10 flex-col lg:flex-row">
        {/* Left Info Panel */}
        <div className="w-full lg:w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Our Vision Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the image and optionally the title and description.
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="w-full lg:w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!visionItem ? (
              <div className="text-center py-8 text-gray-500">
                <p>No data found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: visionItem?.title || "",
                  description: visionItem?.description || "",
                  imageid: visionItem?.imageid?.id || "",
                  imageUrl: visionItem?.imageid?.imageurl || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ values, setFieldValue, handleSubmit }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Image Upload */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <label
                        htmlFor="vision-image"
                        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-red-500 transition-colors bg-gray-50 min-h-[130px]"
                      >
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
                            alt="preview"
                            className="w-40 h-40 object-cover rounded-lg shadow-md mx-auto"
                          />
                        ) : (
                          <div className="text-center">
                            <BsImages className="text-gray-400 text-4xl mb-2 mx-auto" />
                            <p className="text-gray-500 text-sm">
                              Click to upload
                            </p>
                          </div>
                        )}
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e.target.files[0], setFieldValue)
                        }
                        className="hidden"
                        id="vision-image"
                      />
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* Show/Hide Form */}
                    {showUpdateForm && (
                      <>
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
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      {!showUpdateForm && (
                        <button
                          type="button"
                          onClick={() => setShowUpdateForm(true)}
                          className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                        >
                          Update Vision Section
                        </button>
                      )}
                      {showUpdateForm && (
                        <>
                          <button
                            type="submit"
                            disabled={patchLoading || postLoading}
                            className="bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                          >
                            {patchLoading || postLoading
                              ? "Saving..."
                              : "Save Changes"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowUpdateForm(false)}
                            className="bg-gray-400 hover:bg-gray-500 transition-colors text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
