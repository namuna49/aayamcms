import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import axios from "axios";
import { MdClose, MdCloudUpload, MdImage } from "react-icons/md";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  topimageid: Yup.mixed().required("Top image is required"),
});

export default function EditEligibility() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editor = useRef(null);

  const {
    data: entryData,
    loading,
    error,
  } = useGetData(`eligibilityherosection/${id}`);
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const { patchData, load: patchLoading } = usePatchData();

  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    topimageid: null,
  });
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  useEffect(() => {
    if (entryData && !Array.isArray(entryData)) {
      setInitialValues({
        title: entryData.title || "",
        description: entryData.description || "",
        topimageid: entryData.topimageid || null,
      });
      setSelectedImageId(entryData.topimageid?.id || null);
    }
  }, [entryData]);

  if (loading) return <p>Loading entry...</p>;
  if (error) return <p>Error loading entry: {error.message}</p>;

  const selectedImage = imagesData?.find((img) => img.id === selectedImageId);

  const handleNewImageUpload = async (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/"))
      return toast.error("Invalid image file");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image size > 5MB");

    setUploadingNewImage(true);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const uploaded = res.data.fileupload;
      if (uploaded?.id) {
        toast.success("Image uploaded successfully!");
        await refetchImages();
        setSelectedImageId(uploaded.id);
        setFieldValue("topimageid", { id: uploaded.id });
      } else throw new Error("Invalid upload response");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed!");
    } finally {
      setUploadingNewImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (values) => {
    if (!selectedImageId) return toast.error("Select top image");

    const payload = {
      title: values.title,
      description: values.description,
      topimageid: { id: selectedImageId },
    };

    try {
      await patchData(`eligibilityherosection/${id}`, payload);
      toast.success("Updated successfully!");
      navigate("/eligibility"); // back to list page
    } catch (err) {
      console.error(err);
      toast.error("Update failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <h3 className="text-lg font-semibold mb-4">Edit Eligibility</h3>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="flex flex-col gap-4">
            {/* Top Image */}
            <div>
              <label className="font-medium text-gray-700 mb-2 block">
                Top Image *
              </label>
              {selectedImage ? (
                <div className="flex items-center gap-4 mb-2">
                  <img
                    src={selectedImage.imageurl}
                    alt="selected"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImageId(null);
                      setFieldValue("topimageid", null);
                    }}
                    className="flex items-center gap-1 text-red-600"
                  >
                    <MdClose /> Remove
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center mb-2">
                  <MdCloudUpload
                    className="mx-auto text-gray-400 mb-2"
                    size={48}
                  />
                  <p className="text-gray-500 text-sm">No image selected</p>
                </div>
              )}

              {/* Image Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-60 overflow-y-auto p-2 border border-gray-200 rounded-lg mb-2">
                {imagesData?.map((img) => (
                  <div
                    key={img.id}
                    className={`relative cursor-pointer border-2 rounded-lg overflow-hidden ${
                      selectedImageId === img.id
                        ? "border-red-500 ring-2 ring-red-200"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                    onClick={() => {
                      setSelectedImageId(img.id);
                      setFieldValue("topimageid", { id: img.id });
                    }}
                  >
                    <img
                      src={img.imageurl}
                      alt={`img-${img.id}`}
                      className="w-full h-20 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 text-center">
                      ID: {img.id}
                    </div>
                  </div>
                ))}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleNewImageUpload(e, setFieldValue)}
                disabled={uploadingNewImage}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <ErrorMessage
                name="topimageid"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Title */}
            <div>
              <label className="font-medium text-gray-700">Title *</label>
              <Field name="title" className="border p-2 rounded w-full" />
              <ErrorMessage
                name="title"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            {/* Description */}
            <div>
              <label className="font-medium text-gray-700">Description *</label>
              <JoditEditor
                ref={editor}
                value={values.description}
                onBlur={(val) => setFieldValue("description", val)}
                config={{
                  height: 200,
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
              <ErrorMessage
                name="description"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-red-600 text-white rounded-full"
            >
              {patchLoading ? "Updating..." : "Update"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
