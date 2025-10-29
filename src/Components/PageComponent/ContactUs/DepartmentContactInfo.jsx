import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import usePostData from "../../../lib/PostData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdEdit } from "react-icons/md";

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
  socialmedia: yup.string().required("Social media is required"),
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
        // Update existing
        await patchData(`departmentcontact/${editItem.id}`, values);
        toast.success("Updated successfully!");
        setEditItem(null);
      } else {
        // Create new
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
    {
      name: "title",
      label: "Title",
      type: "text",
      placeholder: "Enter title (e.g., Contact Us)",
    },
    {
      name: "subtitle",
      label: "Subtitle",
      type: "text",
      placeholder: "Enter subtitle (e.g., Get in Touch)",
    },
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter contact person name",
    },
    {
      name: "position",
      label: "Position",
      type: "text",
      placeholder: "Enter position (e.g., Department Head)",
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
      placeholder: "Enter email address",
    },
    {
      name: "dayandtime",
      label: "Day and Time",
      type: "text",
      placeholder: "Enter availability (e.g., Mon-Fri, 9AM-5PM)",
    },
    {
      name: "socialmedia",
      label: "Social Media",
      type: "text",
      placeholder: "Enter social media links",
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
    socialmedia: editItem?.socialmedia || "",
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Department Contact Info
          </h3>
          <p className="text-sm text-gray-600">
            Manage department contact information including title, subtitle,
            contact details, and availability.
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
                  {({ handleSubmit }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {formFields.map((field, i) => (
                          <div key={i} className="flex flex-col gap-1">
                            <label className="text-sm capitalize font-medium text-gray-700">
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
                  {data.map((item) => (
                    <div
                      key={item.id}
                      className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-4 flex-1">
                          <div className="flex items-center gap-4">
                            <div>
                              <h5 className="text-lg font-bold text-gray-800">
                                {item.title}
                              </h5>
                              <p className="text-red-600 font-medium">
                                {item.subtitle}
                              </p>
                            </div>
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

                            {item.socialmedia && (
                              <div className="md:col-span-2 lg:col-span-3">
                                <label className="text-sm font-medium text-gray-500">
                                  Social Media
                                </label>
                                <p className="text-gray-700 mt-1 break-words">
                                  {item.socialmedia}
                                </p>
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
                  ))}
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
