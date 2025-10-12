import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";

const schema = Yup.object().shape({
  logoimageid: Yup.mixed().required("Logo image is required"),
});

export default function OurPartnersLogos() {
  const { data, loading, error, refetch } = useGetData("ourpartnerslogos");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleteLoading } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`ourpartnerslogos/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      if (values.logoimageid instanceof File) {
        formData.append("logoimageid", values.logoimageid);
      } else if (values.logoimageid?.id) {
        formData.append("logoimageid", values.logoimageid.id);
      }

      await patchData(`ourpartnerslogos/${editItem.id}`, formData);
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("logoimageid", values.logoimageid);

      console.log("Submitting values:", values);

      await post("ourpartnerslogos", formData, resetForm);
      toast.success("Created successfully!");
      resetForm();
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Our Partners Logos
          </h3>
          <p className="text-sm text-gray-600">
            Upload and manage partner company logos.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                logoimageid: editItem ? editItem.logoimageid : "",
                imageUrl: editItem ? editItem.logoimageid?.imageurl || "" : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ values, setFieldValue, handleSubmit, resetForm }) => (
                <Form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6 border-b pb-8"
                >
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Partner Logo *
                    </label>

                    <label
                      htmlFor="logoimageid"
                      className="cursor-pointer border border-dashed h-32 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-3xl" />
                      )}
                    </label>

                    <input
                      id="logoimageid"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("logoimageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />

                    <ErrorMessage
                      name="logoimageid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {editItem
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
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>

            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-4">
                Current Partner Logos
              </h4>
              <div className="grid grid-cols-4 gap-5">
                {data.map((val, i) => (
                  <div
                    key={val.id || i}
                    className="bg-gray-100 group relative overflow-clip 
                      w-full rounded-md font-semibold shadow-md p-6 flex flex-col items-center justify-center"
                  >
                    <div className="w-full flex flex-col items-center justify-center gap-2">
                      {val.logoimageid?.imageurl ? (
                        <img
                          src={val.logoimageid.imageurl}
                          alt="Partner Logo"
                          className="h-20 w-20 object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-3xl" />
                      )}
                    </div>

                    <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                      <div
                        onClick={() => handleDelete(val.id)}
                        className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                      >
                        <MdDelete />
                      </div>

                      <div
                        onClick={() => setEditItem(val)}
                        className="h-10 w-16 cursor-pointer text-gray-600 bg-white flex items-center justify-center font-medium rounded"
                      >
                        Edit
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
