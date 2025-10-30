import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import JoditEditor from "jodit-react";
import usePostData from "../../../lib/PostData";
import useGetData from "../../../lib/GetDatas";
import axios from "axios";
import toast from "react-hot-toast";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  topimageid: Yup.object().nullable().required("Top image is required"),
});

export default function AddEligibility() {
  const editor = useRef(null);
  const { post, load: postLoading } = usePostData();
  const { data: imagesData, refetch: refetchImages } = useGetData("fileupload");
  const [uploadingNewImage, setUploadingNewImage] = useState(false);

  const handleNewImageUpload = async (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return toast.error("Select a valid image");
    if (file.size > 5 * 1024 * 1024) return toast.error("Max size 5MB");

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
        toast.success("Image uploaded!");
        await refetchImages();
        setFieldValue("topimageid", {
          id: uploaded.id,
          imageurl: uploaded.imageurl,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload failed!");
    } finally {
      setUploadingNewImage(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    if (!values.topimageid?.id) return toast.error("Select top image!");
    const payload = {
      title: values.title,
      description: values.description,
      topimageid: { id: values.topimageid.id },
    };

    try {
      await post("eligibilityherosection", payload);
      toast.success("Created successfully!");
      resetForm();
    } catch (err) {
      console.error(err);
      toast.error("Creation failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <h3 className="text-lg font-semibold mb-4">Add Eligibility</h3>
      <Formik
        enableReinitialize
        initialValues={{ title: "", description: "", topimageid: null }}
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
              {values.topimageid && (
                <img
                  src={values.topimageid.imageurl}
                  alt="selected"
                  className="w-24 h-24 object-cover rounded-lg mb-2"
                />
              )}
              <div className="flex gap-2 mb-2">
                {imagesData?.map((img) => (
                  <img
                    key={img.id}
                    src={img.imageurl}
                    alt=""
                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                      values.topimageid?.id === img.id
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                    onClick={() =>
                      setFieldValue("topimageid", {
                        id: img.id,
                        imageurl: img.imageurl,
                      })
                    }
                  />
                ))}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleNewImageUpload(e, setFieldValue)}
                disabled={uploadingNewImage}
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
              {postLoading ? "Saving..." : "Submit"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
