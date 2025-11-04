import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import axios from "axios";
import { MdClose, MdCloudUpload } from "react-icons/md";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  topimageid: Yup.number().required("Top image is required"),
});

export default function EditEligibility() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editor = useRef(null);

  // Get all eligibility data and find the specific item
  const {
    data: allEligibilityData,
    loading,
    error,
    refetch: refetchEligibility,
  } = useGetData("eligibilityherosection");
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const { patchData, loading: patchLoading } = usePatchData();

  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    topimageid: null,
  });
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);
  const [entryData, setEntryData] = useState(null);

  // Find the specific entry from the array
  useEffect(() => {
    if (allEligibilityData && Array.isArray(allEligibilityData)) {
      const foundEntry = allEligibilityData.find(
        (item) => item.id.toString() === id
      );
      if (foundEntry) {
        setEntryData(foundEntry);
        setInitialValues({
          title: foundEntry.title || "",
          description: foundEntry.description || "",
          topimageid: foundEntry.topimageid?.id || null,
        });
        setSelectedImageId(foundEntry.topimageid?.id || null);
      }
    }
  }, [allEligibilityData, id]);

  if (loading)
    return <div className="flex justify-center py-8">Loading entry...</div>;
  if (error)
    return (
      <div className="text-red-500 text-center py-8">
        Error loading entry: {error.message}
      </div>
    );
  if (!entryData && !loading)
    return (
      <div className="text-red-500 text-center py-8">Entry not found!</div>
    );

  const selectedImage = imagesData?.find((img) => img.id === selectedImageId);

  const handleNewImageUpload = async (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploaded = res.data.fileupload;
      if (uploaded?.id) {
        toast.success("Image uploaded successfully!");
        await refetchImages();
        setSelectedImageId(uploaded.id);
        setFieldValue("topimageid", uploaded.id);
      } else {
        throw new Error("Invalid upload response");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Image upload failed!");
    } finally {
      setUploadingNewImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (values) => {
    if (!selectedImageId) {
      toast.error("Please select a top image");
      return;
    }

    const payload = {
      title: values.title,
      description: values.description,
      topimageid: selectedImageId,
    };

    console.log("Submitting payload:", payload);

    try {
      await patchData(`eligibilityherosection/${id}`, payload);
      toast.success("Updated successfully!");
      await refetchEligibility();
      navigate("/eligibility");
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed! Please try again.");
    }
  };

  return (
    <div className="w-full py-10 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">
          Edit Eligibility Section (ID: {id})
        </h3>
        <button
          onClick={() => navigate("/eligibility")}
          className="px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50"
        >
          Back to List
        </button>
      </div>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="flex flex-col gap-6 bg-white p-6 rounded-lg border border-gray-200">
            <div>
              <label className="font-medium text-gray-700 mb-3 block">
                Top Image *
              </label>

              {selectedImage ? (
                <div className="flex items-center gap-4 mb-4 p-4 border border-green-200 rounded-lg bg-green-50">
                  <img
                    src={selectedImage.imageurl}
                    alt="Selected"
                    className="w-24 h-24 object-cover rounded-lg border"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-green-700">Image Selected</p>
                    <p className="text-sm text-gray-600">
                      ID: {selectedImage.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImageId(null);
                      setFieldValue("topimageid", null);
                    }}
                    className="flex items-center gap-1 text-red-600 hover:text-red-700"
                  >
                    <MdClose size={20} /> Remove
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4 bg-gray-50">
                  <MdCloudUpload
                    className="mx-auto text-gray-400 mb-2"
                    size={48}
                  />
                  <p className="text-gray-500 text-sm">No image selected</p>
                  <p className="text-gray-400 text-xs mt-1">
                    Please select an image from below or upload a new one
                  </p>
                </div>
              )}

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Select from existing images:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-60 overflow-y-auto p-3 border border-gray-200 rounded-lg">
                  {imagesData?.map((img) => (
                    <div
                      key={img.id}
                      className={`relative cursor-pointer border-2 rounded-lg overflow-hidden transition-all ${
                        selectedImageId === img.id
                          ? "border-red-500 ring-2 ring-red-200"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                      onClick={() => {
                        setSelectedImageId(img.id);
                        setFieldValue("topimageid", img.id);
                      }}
                    >
                      <img
                        src={img.imageurl}
                        alt={`img-${img.id}`}
                        className="w-full h-20 object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white text-xs p-1 text-center">
                        ID: {img.id}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-2">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Or upload new image:
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleNewImageUpload(e, setFieldValue)}
                  disabled={uploadingNewImage}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {uploadingNewImage && (
                  <p className="text-blue-600 text-sm mt-1">
                    Uploading image...
                  </p>
                )}
              </div>

              <ErrorMessage
                name="topimageid"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="font-medium text-gray-700 mb-2 block">
                Title *
              </label>
              <Field
                name="title"
                className={`border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  errors.title && touched.title
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter title"
              />
              <ErrorMessage
                name="title"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="font-medium text-gray-700 mb-2 block">
                Description *
              </label>
              <JoditEditor
                ref={editor}
                value={values.description}
                onChange={(val) => setFieldValue("description", val)}
                config={{
                  height: 300,
                  toolbarAdaptive: false,
                  buttons: [
                    "bold",
                    "italic",
                    "underline",
                    "strikethrough",
                    "ul",
                    "ol",
                    "outdent",
                    "indent",
                    "font",
                    "fontsize",
                    "brush",
                    "paragraph",
                    "link",
                    "align",
                    "undo",
                    "redo",
                  ],
                }}
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate("/eligibility")}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={patchLoading}
                className="px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex-1"
              >
                {patchLoading ? "Updating..." : "Update Eligibility"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
