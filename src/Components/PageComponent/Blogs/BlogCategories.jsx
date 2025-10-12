import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  status: Yup.string().required("Status is required"),
});

export default function BlogCategories() {
  const { data, loading, error, refetch } = useGetData("blogcategors");
  const { post, load: postLoading } = usePostData();
  const { patch, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`blogcategors/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Blog Categories
          </h3>
          <p className="text-sm text-gray-600">
            Add, edit, or delete blog categories for organizing your blog posts.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                status: editItem ? editItem.status : "",
              }}
              validationSchema={schema}
              onSubmit={(values, { resetForm }) => {
                if (editItem) {
                  patch("blogcategors", editItem.id, values, resetForm);
                  toast.success("Updated successfully!");
                  setEditItem(null);
                } else {
                  post("blogcategors", values, resetForm);
                  toast.success("Created successfully!");
                }
                setTimeout(() => refetch(), 200);
              }}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Status Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Status *
                    </label>
                    <Field
                      name="status"
                      type="text"
                      placeholder="Enter blog category name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="status"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={postLoading || patchLoading}
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem
                        ? patchLoading
                          ? "Updating..."
                          : "Update"
                        : postLoading
                        ? "Loading..."
                        : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Data List */}
                  <div className="grid grid-cols-4 gap-5 mt-6">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md shadow-md flex flex-col items-center justify-center py-10"
                      >
                        <div className="text-base font-semibold text-gray-700">
                          {val.status}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                          {/* Delete */}
                          <div
                            onClick={() => handleDelete(val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                          >
                            <MdDelete />
                          </div>

                          {/* Edit */}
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
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
