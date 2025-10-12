import React, { useState, useRef } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";
import { BsImages } from "react-icons/bs";
import JoditEditor from "jodit-react";

const schema = Yup.object().shape({
  description: Yup.string().required("Description is required"),
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  role: Yup.string().required("Role is required"),
  testomonialimageid: Yup.mixed().required("Image is required"),
});

export default function Testimonials() {
  const { data, loading, error, refetch } = useGetData("testinomials");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const editor = useRef(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`testinomials/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 300);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("role", values.role);
      formData.append("description", values.description);

      if (values.testomonialimageid instanceof File) {
        formData.append("testomonialimageid", values.testomonialimageid);
      } else if (values.testomonialimageid?.id) {
        formData.append("testomonialimageid", values.testomonialimageid.id);
      }

      await patchData(`testinomials/${editItem.id}`, formData);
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
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("role", values.role);
      formData.append("description", values.description);
      formData.append("testomonialimageid", values.testomonialimageid);

      await post("testinomials", formData, resetForm);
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
            Testimonials
          </h3>
          <p className="text-sm text-gray-600">
            Add or edit testimonials with name, position, role, and feedback.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                description: editItem ? editItem.description : "",
                name: editItem ? editItem.name : "",
                position: editItem ? editItem.position : "",
                role: editItem ? editItem.role : "",
                testomonialimageid: editItem ? editItem.testomonialimageid : "",
                imageUrl: editItem
                  ? editItem.testomonialimageid?.imageurl || ""
                  : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, resetForm, setFieldValue, values }) => (
                <Form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6 border-b pb-8"
                >
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Name *
                    </label>
                    <Field
                      name="name"
                      type="text"
                      placeholder="Enter testimonial name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Position *
                    </label>
                    <Field
                      name="position"
                      type="text"
                      placeholder="Enter position (e.g., CEO, Student)"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="position"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Role *
                    </label>
                    <Field
                      name="role"
                      type="text"
                      placeholder="Enter role (e.g., Partner, Client)"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="role"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Description *
                    </label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onChange={(content) =>
                        setFieldValue("description", content)
                      }
                    />
                    <ErrorMessage
                      name="description"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Upload Image *
                    </label>
                    <label
                      htmlFor="testomonialimageid"
                      className="cursor-pointer border border-dashed h-40 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-4xl" />
                      )}
                    </label>
                    <input
                      id="testomonialimageid"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("testomonialimageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />
                    <ErrorMessage
                      name="testomonialimageid"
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

            <div className="grid grid-cols-3 gap-5 mt-6">
              {data.map((val) => (
                <div
                  key={val.id}
                  className="bg-gray-100 group relative overflow-clip 
                    w-full rounded-md shadow-md p-5 flex flex-col gap-3 items-center justify-center text-center"
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-red-500">
                    {val.testomonialimageid?.imageurl ? (
                      <img
                        src={val.testomonialimageid.imageurl}
                        alt={val.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BsImages
                        size={40}
                        className="text-gray-400 mx-auto mt-4"
                      />
                    )}
                  </div>

                  <div className="font-semibold text-gray-800">{val.name}</div>
                  <div className="text-sm text-gray-600">{val.position}</div>
                  <div className="text-xs text-gray-500 italic">{val.role}</div>

                  <div
                    className="text-sm text-gray-700 mt-2"
                    dangerouslySetInnerHTML={{
                      __html: val.description?.slice(0, 120) + "...",
                    }}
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
          </div>
        </div>
      </div>
    </div>
  );
}
