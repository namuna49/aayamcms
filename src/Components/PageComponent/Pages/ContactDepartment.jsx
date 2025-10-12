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
  imageid: Yup.mixed().required("Image is required"),
  title: Yup.string().required("Title is required"),
  name: Yup.string().required("Name is required"),
  position: Yup.string().required("Position is required"),
  contactnumber: Yup.string().required("Contact number is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  dateandtime: Yup.string().required("Date and time is required"),
});

export default function ContactDepartment() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilitycontactinfo"
  );
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`eligibilitycontactinfo/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("contactnumber", values.contactnumber);
      formData.append("email", values.email);
      formData.append("dateandtime", values.dateandtime);
      if (values.imageid instanceof File) {
        formData.append("imageid", values.imageid);
      }

      await patchData(`eligibilitycontactinfo/${editItem.id}`, formData);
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
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("name", values.name);
      formData.append("position", values.position);
      formData.append("contactnumber", values.contactnumber);
      formData.append("email", values.email);
      formData.append("dateandtime", values.dateandtime);
      formData.append("imageid", values.imageid);

      await post("eligibilitycontactinfo", formData, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  // Safe image URL getter
  const getImageUrl = (item) => {
    if (!item || !item.imageid) return null;
    if (typeof item.imageid === "object" && item.imageid.url) {
      return item.imageid.url;
    }
    return item.imageid;
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Contact Department
          </h3>
          <p className="text-sm text-gray-600">
            Manage department contact information with image, title, and contact
            details.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: editItem ? editItem.imageid : "",
                imageUrl: editItem ? getImageUrl(editItem) : "",
                title: editItem ? editItem.title : "",
                name: editItem ? editItem.name : "",
                position: editItem ? editItem.position : "",
                contactnumber: editItem ? editItem.contactnumber : "",
                email: editItem ? editItem.email : "",
                dateandtime: editItem ? editItem.dateandtime : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ values, setFieldValue, handleSubmit, resetForm }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Image Upload */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Department Image *
                    </label>
                    <label
                      htmlFor="imageid"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl" />
                      )}
                    </label>
                    <input
                      id="imageid"
                      name="imageid"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("imageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />
                    <ErrorMessage
                      name="imageid"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Title Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Title *
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="Enter department title"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Name Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Name *
                    </label>
                    <Field
                      name="name"
                      type="text"
                      placeholder="Enter contact person name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Position Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Position *
                    </label>
                    <Field
                      name="position"
                      type="text"
                      placeholder="Enter position"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="position"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Contact Number Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Contact Number *
                    </label>
                    <Field
                      name="contactnumber"
                      type="text"
                      placeholder="Enter contact number"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="contactnumber"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Email *
                    </label>
                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter email address"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Date and Time Field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Date and Time *
                    </label>
                    <Field
                      name="dateandtime"
                      type="text"
                      placeholder="Enter date and time availability"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="dateandtime"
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

                  <div className="grid grid-cols-2 gap-5 mt-6">
                    {data.map((val, i) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md font-semibold shadow-md flex flex-col p-6"
                      >
                        <div className="flex items-start gap-4">
                          {getImageUrl(val) && (
                            <img
                              src={getImageUrl(val)}
                              alt={val.title}
                              className="h-16 w-16 object-cover rounded"
                            />
                          )}
                          <div className="flex-1">
                            <div className="text-lg font-bold text-gray-800">
                              {val.title}
                            </div>
                            <div className="text-sm text-gray-600">
                              <strong>{val.name}</strong> - {val.position}
                            </div>
                            <div className="text-sm text-gray-700 mt-1">
                              <strong>Contact:</strong> {val.contactnumber}
                            </div>
                            <div className="text-sm text-gray-700">
                              <strong>Email:</strong> {val.email}
                            </div>
                            <div className="text-sm text-gray-700">
                              <strong>Available:</strong> {val.dateandtime}
                            </div>
                          </div>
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
                            className="h-10 w-16 cursor-pointer text-blue-600 bg-white flex items-center justify-center font-medium rounded"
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
