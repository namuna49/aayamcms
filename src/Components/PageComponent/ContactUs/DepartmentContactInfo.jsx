import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik, FieldArray } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdEdit } from "react-icons/md";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaGlobe,
} from "react-icons/fa";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  name: yup.string().required("Name is required"),
  position: yup.string().required("Position is required"),
  contactnumber: yup.string().required("Contact number is required"),
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  dayandtime: yup.string().required("Day and time is required"),
  socialmedia: yup
    .array()
    .of(
      yup.object().shape({
        platform: yup.string().required("Platform is required"),
        url: yup
          .string()
          .url("Please enter a valid URL")
          .required("Social media URL is required"),
      })
    )
    .min(1, "At least one social media link is required"),
});

export default function DepartmentContactInfo() {
  const { data, loading, error, refetch } = useGetData("departmentcontact");
  const { patchData, load: patchLoading } = usePatchData();
  const { post, load: postLoading } = usePostData();
  const { deleteData, loading: deleteLoading } = useDeleteData();

  const [showForm, setShowForm] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editItem) {
        await patchData(`departmentcontact/${editItem.id}`, values);
        toast.success("Updated successfully!");
        setEditItem(null);
      } else {
        await post("departmentcontact", values);
        toast.success("Created successfully!");
      }
      setShowForm(false);
      resetForm();
      refetch();
    } catch (err) {
      toast.error(editItem ? "Update failed!" : "Create failed!");
      console.error("Submit error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this contact?")) return;
    try {
      await deleteData(`departmentcontact/${id}`);
      toast.success("Deleted successfully!");
      refetch();
    } catch (err) {
      toast.error("Delete failed!");
      console.error("Delete error:", err);
    }
  };

  const handleCreateNew = () => {
    setEditItem(null);
    setIsCreating(true);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setIsCreating(false);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditItem(null);
    setIsCreating(false);
  };

  const formFields = [
    { name: "title", label: "Title", type: "text", placeholder: "Enter title" },
    {
      name: "subtitle",
      label: "Subtitle",
      type: "text",
      placeholder: "Enter subtitle",
    },
    { name: "name", label: "Name", type: "text", placeholder: "Enter name" },
    {
      name: "position",
      label: "Position",
      type: "text",
      placeholder: "Enter position",
    },
    {
      name: "contactnumber",
      label: "Contact Number",
      type: "text",
      placeholder: "Enter contact number",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter email",
    },
    {
      name: "dayandtime",
      label: "Day and Time",
      type: "text",
      placeholder: "e.g., Mon-Fri, 9AM-5PM",
    },
  ];

  const initialValues = {
    title: editItem?.title || "",
    subtitle: editItem?.subtitle || "",
    name: editItem?.name || "",
    position: editItem?.position || "",
    contactnumber: editItem?.contactnumber || "",
    email: editItem?.email || "",
    dayandtime: editItem?.dayandtime || "",
    socialmedia:
      Array.isArray(editItem?.socialmedia) && editItem.socialmedia.length > 0
        ? editItem.socialmedia
        : (() => {
            try {
              const parsed =
                typeof editItem?.socialmedia === "string"
                  ? JSON.parse(editItem.socialmedia)
                  : [];
              return Array.isArray(parsed) && parsed.length > 0
                ? parsed
                : [{ platform: "", url: "" }];
            } catch {
              return [{ platform: "", url: "" }];
            }
          })(),
  };

  const getPlatformIcon = (platform) => {
    switch (platform?.toLowerCase()) {
      case "facebook":
        return <FaFacebook className="text-blue-600" />;
      case "instagram":
        return <FaInstagram className="text-pink-500" />;
      case "linkedin":
        return <FaLinkedin className="text-blue-700" />;
      case "twitter":
        return <FaTwitter className="text-sky-500" />;
      default:
        return <FaGlobe className="text-gray-500" />;
    }
  };

  const parseSocialMedia = (sm) => {
    if (!sm) return [];
    if (Array.isArray(sm)) return sm;
    try {
      const parsed = JSON.parse(sm);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Department Contact Info
          </h3>
          <p className="text-sm text-gray-600">
            Manage department contact details and social media links with icons.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {/* Form Section */}
            {showForm ? (
              <div className="border-b border-gray-200 pb-6">
                <h4 className="text-lg font-semibold mb-4">
                  {editItem ? "Edit Contact" : "Create New Contact"}
                </h4>
                <Formik
                  enableReinitialize
                  initialValues={initialValues}
                  validationSchema={schema}
                  onSubmit={handleSubmit}
                >
                  {({ values, handleSubmit }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {formFields.map((field, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                              {field.label} *
                            </label>
                            <Field
                              name={field.name}
                              type={field.type}
                              placeholder={field.placeholder}
                              className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                            />
                            <ErrorMessage
                              name={field.name}
                              component="div"
                              className="text-red-500 text-sm mt-1"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Social Media FieldArray */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Social Media Links *
                        </label>
                        <FieldArray name="socialmedia">
                          {({ push, remove }) => (
                            <div className="flex flex-col gap-4">
                              {values.socialmedia.map((link, index) => (
                                <div
                                  key={index}
                                  className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center"
                                >
                                  <div>
                                    <Field
                                      name={`socialmedia.${index}.platform`}
                                      placeholder="Platform (e.g., Facebook)"
                                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors w-full"
                                    />
                                    <ErrorMessage
                                      name={`socialmedia.${index}.platform`}
                                      component="div"
                                      className="text-red-500 text-sm mt-1"
                                    />
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Field
                                      name={`socialmedia.${index}.url`}
                                      placeholder="URL (e.g., https://facebook.com/yourpage)"
                                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors flex-1"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => remove(index)}
                                      className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                                      title="Remove link"
                                    >
                                      <MdDelete size={18} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              <button
                                type="button"
                                onClick={() => push({ platform: "", url: "" })}
                                className="mt-2 text-sm text-red-600 font-medium hover:underline self-start"
                              >
                                + Add another link
                              </button>
                            </div>
                          )}
                        </FieldArray>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button
                          type="submit"
                          disabled={patchLoading || postLoading}
                          className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {patchLoading || postLoading
                            ? "Saving..."
                            : editItem
                            ? "Update Contact"
                            : "Create Contact"}
                        </button>
                        <button
                          type="button"
                          onClick={handleCancel}
                          className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                        >
                          Cancel
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <h4 className="text-lg font-semibold">Department Contacts</h4>
                <button
                  onClick={handleCreateNew}
                  className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Add New Contact
                </button>
              </div>
            )}

            {/* Display Section */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-4">
                {data && data.length > 0 ? "All Contacts" : "No Contacts Found"}
              </h4>

              {data && data.length > 0 ? (
                <div className="grid gap-4">
                  {data.map((item) => {
                    const socialLinks = parseSocialMedia(item.socialmedia);
                    return (
                      <div
                        key={item.id}
                        className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <div className="space-y-4 flex-1">
                            <div>
                              <h5 className="text-lg font-bold text-gray-800">
                                {item.title}
                              </h5>
                              <p className="text-red-600 font-medium">
                                {item.subtitle}
                              </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Contact Person
                                </label>
                                <p className="text-gray-700 font-medium mt-1">
                                  {item.name}
                                </p>
                                <p className="text-gray-600 text-sm">
                                  {item.position}
                                </p>
                              </div>

                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Contact Details
                                </label>
                                <p className="text-gray-700 mt-1">
                                  {item.contactnumber}
                                </p>
                                <p className="text-blue-600 text-sm">
                                  {item.email}
                                </p>
                              </div>

                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Availability
                                </label>
                                <p className="text-gray-700 mt-1">
                                  {item.dayandtime}
                                </p>
                              </div>

                              {socialLinks.length > 0 && (
                                <div className="md:col-span-2 lg:col-span-3">
                                  <label className="text-sm font-medium text-gray-500">
                                    Social Media
                                  </label>
                                  <div className="flex flex-wrap gap-3 mt-2">
                                    {socialLinks.map((link, i) => (
                                      <a
                                        key={i}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 bg-white border rounded-full hover:bg-gray-100 transition flex items-center justify-center w-9 h-9"
                                        title={link.platform}
                                      >
                                        {getPlatformIcon(link.platform)}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 ml-4">
                            <button
                              onClick={() => handleEdit(item)}
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                              title="Edit"
                            >
                              <MdEdit size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              disabled={deleteLoading}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors disabled:opacity-50"
                              title="Delete"
                            >
                              <MdDelete size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-500 mb-2">
                    No department contacts found.
                  </p>
                  <p className="text-sm text-gray-400">
                    Click "Add New Contact" to create your first department
                    contact.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
