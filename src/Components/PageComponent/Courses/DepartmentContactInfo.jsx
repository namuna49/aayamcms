import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete } from "react-icons/md";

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
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
    try {
      await deleteData(`departmentcontact/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Delete failed!");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`departmentcontact/${editItem.id}`, values);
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
      await post("departmentcontact", values, resetForm);
      toast.success("Created successfully!");
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
    { name: "name", label: "Name", type: "text" },
    { name: "position", label: "Position", type: "text" },
    { name: "contactnumber", label: "Contact Number", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "dayandtime", label: "Day and Time", type: "text" },
    { name: "socialmedia", label: "Social Media", type: "text" },
  ];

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
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                subtitle: editItem ? editItem.subtitle : "",
                name: editItem ? editItem.name : "",
                position: editItem ? editItem.position : "",
                contactnumber: editItem ? editItem.contactnumber : "",
                email: editItem ? editItem.email : "",
                dayandtime: editItem ? editItem.dayandtime : "",
                socialmedia: editItem ? editItem.socialmedia : "",
              }}
              validationSchema={schema}
              onSubmit={editItem ? handleUpdate : handleCreate}
            >
              {({ handleSubmit, resetForm }) => (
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

            {/* Display Section - Current Department Contacts */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">
                Current Department Contacts
              </h4>
              <div className="grid grid-cols-2 gap-5">
                {data.map((val) => (
                  <div
                    key={val.id}
                    className="bg-gray-100 group relative overflow-clip 
                      w-full rounded-md shadow-md flex flex-col p-6"
                  >
                    <div className="text-lg font-bold text-gray-800 mb-2">
                      {val.title}
                    </div>
                    <div className="text-sm text-red-600 font-medium mb-3">
                      {val.subtitle}
                    </div>

                    <div className="space-y-2 text-sm text-gray-700">
                      <div>
                        <span className="font-medium">Contact Person:</span>{" "}
                        {val.name}
                      </div>
                      <div>
                        <span className="font-medium">Position:</span>{" "}
                        {val.position}
                      </div>
                      <div>
                        <span className="font-medium">Phone:</span>{" "}
                        {val.contactnumber}
                      </div>
                      <div>
                        <span className="font-medium">Email:</span> {val.email}
                      </div>
                      <div>
                        <span className="font-medium">Availability:</span>{" "}
                        {val.dayandtime}
                      </div>
                      <div>
                        <span className="font-medium">Social Media:</span>{" "}
                        {val.socialmedia}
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

              {data.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No department contacts added yet. Create your first contact
                  above.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
