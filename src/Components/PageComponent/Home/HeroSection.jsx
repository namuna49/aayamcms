import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import axios from "axios";
import { useRef, useState } from "react";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
  imageid: Yup.mixed().required("Image is required"),
});

export default function HeroSection() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("herosection");
  const { patchData, load: patchLoading } = usePatchData();
  const { postData, load: postLoading } = usePostData();
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const heroItem = data && data.length > 0 ? data[0] : null;

  const handleUpdate = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      subtitle: values.subtitle,
      description: values.description,
      herosectionimageid: values.imageid,
    };

    try {
      if (heroItem) {
        await patchData(`herosection/${heroItem.id}`, payload);
        toast.success("Hero section updated!");
      } else {
        await postData("herosection", payload);
        toast.success("Hero section added!");
      }

      setShowUpdateForm(false);
      refetch();
      resetForm();
    } catch (err) {
      console.error(err);
      toast.error("Update failed!");
    }
  };

  const handleFileUpload = async (file, setFieldValue) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploaded = res.data; // Make sure backend returns { id, imageurl }
      setFieldValue("imageid", uploaded?.id || "");
      setFieldValue("imageUrl", uploaded?.imageurl || "");
      toast.success("Image uploaded successfully!");
    } catch (err) {
      console.error("Image upload failed:", err);
      toast.error("Image upload failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info Panel */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Hero Section
          </h3>
          <p className="text-sm text-gray-600">
            Update the image, title, subtitle, and description for the hero
            section.
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!heroItem ? (
              <div className="text-center py-8 text-gray-500">
                <p>No data found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Contact admin to create initial entry.
                </p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: heroItem?.title || "",
                  subtitle: heroItem?.subtitle || "",
                  description: heroItem?.description || "",
                  imageid: heroItem?.herosectionimageid?.id || "",
                  imageUrl: heroItem?.herosectionimageid?.imageurl || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue, handleSubmit }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Image Section */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <label
                        htmlFor="hero-image"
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
                        id="hero-image"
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

                        {/* Subtitle */}
                        <div className="flex flex-col gap-1">
                          <label className="text-sm font-medium text-gray-700">
                            Subtitle *
                          </label>
                          <Field
                            name="subtitle"
                            type="text"
                            placeholder="Enter subtitle"
                            className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                          />
                          <ErrorMessage
                            name="subtitle"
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
                          Update Hero Section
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
