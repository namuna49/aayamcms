import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import axios from "axios";
import { useState, useRef } from "react";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  imageid: Yup.mixed().required("Image is required"),
});

export default function AboutUsGroupType() {
  const { data, loading, error, refetch } = useGetData("aboutusgrouptypes");
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { post: postData, load: postLoading } = usePostData();

  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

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
      toast.success("Image uploaded!");
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed!");
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      description: values.description,
      imageid: values.imageid,
    };

    try {
      if (editItem) {
        await patchData("aboutusgrouptypes", editItem.id, payload, () => {
          toast.success("Group type updated!");
          setEditItem(null);
          setShowForm(false);
          refetch();
          resetForm();
        });
      } else {
        await postData("aboutusgrouptypes", payload, () => {
          toast.success("Group type created!");
          setShowForm(false);
          refetch();
          resetForm();
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Save failed!");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://sitebackend.aayamglobal.com/aboutusgrouptypes/${id}`
      );
      toast.success("Deleted successfully!");
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  const currentItem = editItem || null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Info Section */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            About Us Group Type
          </h3>
          <p className="text-sm text-gray-600">
            Manage About Us group types including image, title, and description.
          </p>
        </div>

        {/* Form Section */}
        <div className="w-[75%]">
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!showForm ? (
              <div>
                <div className="flex justify-between mb-4">
                  <h4 className="text-lg font-semibold">Current Group Types</h4>
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-6 rounded-full"
                  >
                    Add New
                  </button>
                </div>

                {data?.length > 0 ? (
                  <div className="grid grid-cols-2 gap-5">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 relative rounded-lg shadow-md p-6 border border-gray-200 group"
                      >
                        <div className="flex items-start gap-4">
                          {val.imageid && (
                            <img
                              src={val.imageid.imageurl || val.imageid}
                              alt={val.title}
                              className="h-16 w-16 object-cover rounded-lg"
                            />
                          )}
                          <div>
                            <div className="text-lg font-bold text-gray-800">
                              {val.title}
                            </div>
                            <div
                              className="text-sm text-gray-700 mt-2 line-clamp-3"
                              dangerouslySetInnerHTML={{
                                __html: val.description,
                              }}
                            ></div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => handleDelete(val.id)}
                            className="h-8 w-8 text-red-600 bg-white flex items-center justify-center rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                          >
                            <MdDelete />
                          </button>
                          <button
                            onClick={() => {
                              setEditItem(val);
                              setShowForm(true);
                            }}
                            className="h-8 w-16 text-blue-600 bg-white flex items-center justify-center font-medium text-sm rounded-md shadow-sm border border-gray-300 hover:bg-gray-50"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center">No data found.</p>
                )}
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  title: currentItem?.title || "",
                  description: currentItem?.description || "",
                  imageid: currentItem?.imageid?.id || "",
                  imageUrl: currentItem?.imageid?.imageurl || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ values, handleSubmit, setFieldValue }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Image Upload */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Image *
                      </label>
                      <label
                        htmlFor="group-image"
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
                        id="group-image"
                        accept="image/*"
                        onChange={(e) =>
                          handleFileUpload(e.target.files[0], setFieldValue)
                        }
                        className="hidden"
                      />
                      <ErrorMessage
                        name="imageid"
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
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Description */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <Field
                        as="textarea"
                        name="description"
                        rows="4"
                        placeholder="Enter description"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                      />
                      <ErrorMessage
                        name="description"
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
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditItem(null);
                        }}
                        className="bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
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
