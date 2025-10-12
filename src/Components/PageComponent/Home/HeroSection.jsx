import React, { useRef } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import axios from "axios";
import usePatchData from "../../../lib/PatchData";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";

const schema = yup.object().shape({
  imageid: yup.string().required("Image is required"),
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  description: yup.string().required("Description is required"),
});

export default function HeroSection() {
  const editor = useRef(null);
  const { patch, load: patching } = usePatchData();
  const { post, load: posting } = usePostData();
  const { data, loading, error, refetch } = useGetData("herosection");

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  const fileUpload = (file, setFieldValue) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("images", file);

    axios
      .post("http://localhost:5000/fileupload/", formData)
      .then((res) => {
        const uploaded = res.data.fileupload;
        setFieldValue("imageid", uploaded?.id || "");
        setFieldValue("imageurl", uploaded?.imageurl || "");
      })
      .catch(() => toast.error("Image upload failed"));
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info Section */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">Hero Section</h3>
          <p className="text-sm text-gray-600">
            Add or update the title, image, subtitle, and description for the hero section.
          </p>
        </div>

        {/* Form Section */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: data?.[0]?.herosectionimageid?.id || "",
                imageurl: data?.[0]?.herosectionimageid?.imageurl || "",
                title: data?.[0]?.title || "",
                subtitle: data?.[0]?.subtitle || "",
                description: data?.[0]?.description || "",
              }}
              validationSchema={schema}
              onSubmit={(values, { resetForm }) => {
                const payload = {
                  title: values.title,
                  subtitle: values.subtitle,
                  description: values.description,
                  herosectionimageid: values.imageid, 
                };

                if (data && data.length > 0) {
                  patch("herosection", data[0].id, payload, resetForm);
                  toast.success("Hero section updated!");
                } else {
                  post("herosection", payload, resetForm);
                  toast.success("Hero section added!");
                }

                setTimeout(() => refetch(), 300);
              }}
            >
              {({ handleSubmit, setFieldValue, values }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Image *</label>
                    <label
                      htmlFor="images"
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-[#166a63] transition"
                    >
                      {values.imageid ? (
                        <img
                          src={values.imageurl}
                          alt="Uploaded Image"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl" />
                      )}
                    </label>
                    <input
                      id="images"
                      type="file"
                      className="hidden"
                      onChange={(e) => fileUpload(e.target.files[0], setFieldValue)}
                    />
                    <ErrorMessage name="imageid" component="div" className="text-red-500 text-sm" />
                  </div>

                  {/* Text Fields */}
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">{field.label} *</label>
                      <Field
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage name={field.name} component="div" className="text-red-500 text-sm" />
                    </div>
                  ))}

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Description *</label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onBlur={(newContent) => setFieldValue("description", newContent)}
                    />
                    <ErrorMessage name="description" component="div" className="text-red-500 text-sm" />
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={patching || posting}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {patching || posting ? "Saving..." : data ? "Update Hero Section" : "Add Hero Section"}
                    </button>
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
