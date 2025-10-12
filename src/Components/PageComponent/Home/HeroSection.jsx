import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import { BsImages } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import axios from "axios";

const schema = yup.object().shape({
  imageid: yup.string().required("Image is required"),
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  description: yup.string().required("Description is required"),
});

export default function HeroSection() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("herosection");
  const { patchData, load: patchLoading } = usePatchData();

  const [imageUploading, setImageUploading] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleUpdate = async (values) => {
    try {
      const heroItem = data && data.length > 0 ? data[0] : null;

      if (!heroItem) {
        toast.error("No hero section found to update!");
        return;
      }

      const payload = {
        title: values.title,
        subtitle: values.subtitle,
        description: values.description,
        imageid: values.imageid,
      };

      await patchData(`herosection/${heroItem.id}`, payload);
      toast.success("Updated successfully!");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleImageUpload = async (file, setFieldValue) => {
    if (!file) return;

    setImageUploading(true);
    const tempUrl = URL.createObjectURL(file);
    setFieldValue("imageUrl", tempUrl);

    try {
      const formData = new FormData();
      formData.append("images", file);

      const response = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload response:", response.data);

      let imageId = null;
      let imageUrl = null;

      if (response.data.fileupload) {
        imageId = response.data.fileupload.id;
        imageUrl =
          response.data.fileupload.imageUrl || response.data.fileupload.url;
      } else if (response.data.id) {
        imageId = response.data.id;
        imageUrl = response.data.imageUrl || response.data.url;
      } else if (response.data.data) {
        imageId = response.data.data.id;
        imageUrl = response.data.data.imageUrl || response.data.data.url;
      }

      if (imageId && imageUrl) {
        setFieldValue("imageid", imageId);
        setFieldValue("imageUrl", imageUrl);
        toast.success("Image uploaded successfully!");
      } else {
        throw new Error("Could not extract image data from response");
      }
    } catch (err) {
      console.error("Image upload error:", err);
      toast.error(
        "Image upload failed: " + (err.response?.data?.message || err.message)
      );
      setFieldValue("imageUrl", "");
      setFieldValue("imageid", "");
    } finally {
      setImageUploading(false);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  const heroItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Hero Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the title, image, subtitle, and description for the hero
            section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!heroItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No hero section found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  imageid: heroItem?.herosectionimageid?.id || "",
                  imageUrl: heroItem?.herosectionimageid?.imageurl || "",
                  title: heroItem?.title || "",
                  subtitle: heroItem?.subtitle || "",
                  description: heroItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition">
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
                            alt="preview"
                            className="w-48 h-48 object-cover rounded-lg mb-4 shadow-md"
                          />
                        ) : (
                          <BsImages className="text-gray-300 text-5xl mb-4" />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              handleImageUpload(file, setFieldValue);
                            }
                          }}
                          className="hidden"
                          id="hero-image-input"
                          disabled={imageUploading}
                        />
                        <label
                          htmlFor="hero-image-input"
                          className={`text-gray-500 cursor-pointer ${
                            imageUploading
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                        >
                          {imageUploading
                            ? "Uploading..."
                            : values.imageUrl
                            ? "Change Image"
                            : "Upload Image"}
                        </label>
                      </div>
                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm"
                      />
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
                        disabled={patchLoading || imageUploading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading ? "Updating..." : "Update Hero Section"}
                      </button>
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
