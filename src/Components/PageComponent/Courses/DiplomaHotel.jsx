import React, { useRef, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  notice: yup.string().required("Notice is required"),
});

export default function DiplomaHotel() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("diplomainhotelmtop");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const displayData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    try {
      await deleteData(`diplomainhotelmtop/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`diplomainhotelmtop/${editItem.id}`, values);
      toast.success("Updated successfully!");
      setEditItem(null);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("diplomainhotelmtop", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [{ name: "title", label: "Title", type: "text" }];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Diploma in Hotel Management Notice Board
          </h3>
          <p className="text-sm text-gray-600">
            Manage notice board content including title, description, and notice
            details.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                description: editItem ? editItem.description : "",
                notice: editItem ? editItem.notice : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, setFieldValue, values, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm capitalize font-medium text-gray-700">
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
                    <Field
                      as="textarea"
                      name="description"
                      placeholder="Enter description"
                      rows={4}
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Notice *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.notice}
                      onBlur={(newContent) =>
                        setFieldValue("notice", newContent)
                      }
                    />
                    <ErrorMessage
                      name="notice"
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

            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">
                Current Notice Board Items
              </h4>

              {!Array.isArray(data) && (
                <div className="p-4 bg-red-50 rounded mb-4">
                  <pre className="text-xs mt-2 overflow-auto">
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </div>
              )}

              <div className="grid grid-cols-2 gap-5">
                {displayData.map((val) => (
                  <div
                    key={val.id}
                    className="bg-gray-100 group relative overflow-clip 
                      w-full rounded-md shadow-md flex flex-col p-6"
                  >
                    <div className="text-lg font-bold text-gray-800 mb-2">
                      {val.title}
                    </div>
                    <div className="text-sm text-gray-700 mb-3">
                      {val.description}
                    </div>
                    <div
                      className="text-sm text-gray-600 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: val.notice }}
                    />

                    <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                      <div
                        onClick={() => handleDelete(val.id)}
                        className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center rounded"
                      >
                        <MdDelete />
                      </div>

                      <div
                        onClick={() => setEditItem(val)}
                        className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded"
                      >
                        Edit
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {displayData.length === 0 && (
                <p className="text-gray-600">No notice board items found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
