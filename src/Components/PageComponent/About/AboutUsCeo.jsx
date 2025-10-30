import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import useDeleteData from "../../../lib/DeleteData";
import axios from "axios";
import JoditEditor from "jodit-react";

const schema = Yup.object().shape({
  ceoname: Yup.string().required("CEO name is required"),
  position: Yup.string().required("Position is required"),
  description: Yup.string().required("Description is required"),
  moreinfo: Yup.string().required("More info is required"),
  ceoimageid: Yup.object().shape({
    id: Yup.number().required("CEO image is required"),
  }),
});

export default function AboutUsCeo() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("aboutusceo");
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { post: postData, load: postLoading } = usePostData();
  const { deleteData } = useDeleteData();

  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const ceo = Array.isArray(data) && data.length > 0 ? data[0] : null;

  // File upload
  const handleFileUpload = async (file, setFieldValue) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("images", file);

    try {
      const res = await axios.post(
        "https://sitebackend.aayamglobal.com/fileupload/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const uploaded = res.data.fileupload;

      if (uploaded && uploaded.id) {
        setFieldValue("ceoimageid", { id: uploaded.id }); // only send {id}
        setFieldValue("imageUrl", uploaded.imageurl || uploaded.url);
        toast.success("Image uploaded successfully!");
      } else {
        toast.error("Image upload failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed!");
    }
  };

  // Submit handler
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const payload = {
        ceoname: values.ceoname,
        position: values.position,
        description: values.description,
        moreinfo: values.moreinfo,
        ceoimageid: { id: values.ceoimageid.id }, // only id
      };

      if (ceo) {
        await patchData(`aboutusceo/${ceo.id}`, payload);
        toast.success("CEO updated successfully!");
      } else {
        await postData("aboutusceo", payload);
        toast.success("CEO created successfully!");
      }

      resetForm();
      setShowForm(false);
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Operation failed!");
    }
  };

  // Delete handler
  const handleDelete = async (id) => {
    try {
      await deleteData(`aboutusceo/${id}`);
      toast.success("CEO deleted successfully!");
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Panel */}
        <div className="w-full lg:w-[25%] flex flex-col gap-4">
          <h3 className="text-base font-semibold underline mb-2">
            About Us - CEO
          </h3>
          <p className="text-sm text-gray-600">
            Update CEO information including image, name, position, description,
            and more info.
          </p>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-[75%]">
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {/* CEO Card */}
            {ceo && !showForm && (
              <div className="border border-gray-200 rounded-lg shadow-md p-4 flex flex-col items-center gap-3">
                <img
                  src={ceo.ceoimageid?.imageurl || ceo.ceoimageid?.url}
                  alt={ceo.ceoname}
                  className="w-32 h-32 object-cover rounded-full border-2 border-red-600"
                />
                <h3 className="text-lg font-bold text-gray-800">
                  {ceo.ceoname}
                </h3>
                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-red-600 hover:bg-red-700 text-white py-2.5 px-6 rounded-full text-sm font-semibold"
                  >
                    Update CEO
                  </button>
                  <button
                    onClick={() => handleDelete(ceo.id)}
                    className="bg-gray-400 hover:bg-gray-500 text-white py-2.5 px-6 rounded-full text-sm font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}

            {/* Form */}
            {showForm && (
              <Formik
                enableReinitialize
                initialValues={{
                  ceoname: ceo?.ceoname || "",
                  position: ceo?.position || "",
                  description: ceo?.description || "",
                  moreinfo: ceo?.moreinfo || "",
                  ceoimageid: ceo?.ceoimageid || {},
                  imageUrl:
                    ceo?.ceoimageid?.imageurl || ceo?.ceoimageid?.url || "",
                }}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ values, setFieldValue, handleSubmit }) => (
                  <Form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Image Upload */}
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        CEO Image *
                      </label>
                      <label
                        htmlFor="ceo-image"
                        className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden hover:border-red-500 transition"
                      >
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
                            alt="preview"
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <BsImages className="text-gray-300 text-5xl" />
                        )}
                      </label>
                      <input
                        id="ceo-image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files[0], setFieldValue)
                        }
                      />
                      <ErrorMessage
                        name="ceoimageid.id"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Text Fields */}
                    {["ceoname", "position", "moreinfo"].map((field) => (
                      <div key={field} className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          {field === "ceoname"
                            ? "CEO Name"
                            : field.charAt(0).toUpperCase() +
                              field.slice(1)}{" "}
                          *
                        </label>
                        <Field
                          name={field}
                          type="text"
                          placeholder={`Enter ${field}`}
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
                        <ErrorMessage
                          name={field}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}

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
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-4">
                      <button
                        type="submit"
                        disabled={patchLoading || postLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading || postLoading
                          ? "Saving..."
                          : ceo
                          ? "Update CEO"
                          : "Create CEO"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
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
