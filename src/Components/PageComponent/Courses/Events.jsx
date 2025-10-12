import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";
import { MdDelete, MdEdit, MdAdd } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  eventdescription: Yup.string().required("Description is required"),
  eventdate: Yup.string().required("Event date is required"),
  eventlocation: Yup.string().required("Event location is required"),
  eventstatus: Yup.string().required("Event status is required"),
});

export default function Events() {
  const { data, loading, error, refetch } = useGetData("eventsandupdates");
  const { post, load: postLoading } = usePostData();
  const { patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleting } = useDeleteData();

  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const eventsData = Array.isArray(data) ? data : [];

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteData(`eventsandupdates/${id}`);
        toast.success("Event deleted successfully!");
        setTimeout(() => refetch(), 200);
      } catch (err) {
        toast.error("Delete failed!");
      }
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      await patchData(`eventsandupdates/${editItem.id}`, values);
      toast.success("Event updated successfully!");
      setEditItem(null);
      setShowForm(false);
      resetForm();
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Update failed!");
      console.error("Update error:", err);
    }
  };

  const handleCreate = async (values, { resetForm }) => {
    try {
      await post("eventsandupdates", values, resetForm);
      toast.success("Event created successfully!");
      setShowForm(false);
      setTimeout(() => refetch(), 200);
    } catch (err) {
      toast.error("Create failed!");
      console.error("Create error:", err);
    }
  };

  const handleAdd = () => {
    setEditItem(null);
    setShowForm(true);
  };

  const handleEdit = (event) => {
    setEditItem(event);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditItem(null);
    setShowForm(false);
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Events Section
          </h3>
          <p className="text-sm text-gray-600">
            Manage events and updates. Add, edit, or delete events.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6">
            {/* Header with Add Button */}
            <div className="mb-6 flex justify-between items-center">
              <h4 className="text-lg font-semibold text-gray-800">
                All Events ({eventsData.length})
              </h4>
              <button
                onClick={handleAdd}
                className="bg-green-600 hover:bg-green-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full flex items-center gap-2"
              >
                <MdAdd size={18} />
                Add New Event
              </button>
            </div>

            {/* Event Form */}
            {showForm && (
              <div className="mb-6 p-6 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-4">
                  {editItem ? "Edit Event" : "Create New Event"}
                </h4>
                <Formik
                  enableReinitialize
                  initialValues={{
                    title: editItem ? editItem.title : "",
                    eventdescription: editItem ? editItem.eventdescription : "",
                    eventdate: editItem ? editItem.eventdate : "",
                    eventlocation: editItem ? editItem.eventlocation : "",
                    eventstatus: editItem ? editItem.eventstatus : "upcoming",
                  }}
                  validationSchema={schema}
                  onSubmit={editItem ? handleUpdate : handleCreate}
                >
                  {({ handleSubmit }) => (
                    <Form
                      onSubmit={handleSubmit}
                      className="grid grid-cols-2 gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Event Title *
                        </label>
                        <Field
                          name="title"
                          type="text"
                          placeholder="Enter event title"
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
                        <ErrorMessage
                          name="title"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Event Date *
                        </label>
                        <Field
                          name="eventdate"
                          type="date"
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
                        <ErrorMessage
                          name="eventdate"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Event Location *
                        </label>
                        <Field
                          name="eventlocation"
                          type="text"
                          placeholder="Enter event location"
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        />
                        <ErrorMessage
                          name="eventlocation"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Event Status *
                        </label>
                        <Field
                          as="select"
                          name="eventstatus"
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="active">Active</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </Field>
                        <ErrorMessage
                          name="eventstatus"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="col-span-2 flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                          Event Description *
                        </label>
                        <Field
                          as="textarea"
                          name="eventdescription"
                          rows="4"
                          placeholder="Enter event description"
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
                        />
                        <ErrorMessage
                          name="eventdescription"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>

                      <div className="col-span-2 flex gap-3">
                        <button
                          type="submit"
                          disabled={postLoading || patchLoading}
                          className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {editItem
                            ? patchLoading
                              ? "Updating..."
                              : "Update Event"
                            : postLoading
                            ? "Creating..."
                            : "Create Event"}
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
            )}

            {/* Display existing events */}
            <div className="grid grid-cols-1 gap-6">
              {eventsData.length > 0 ? (
                eventsData.map((event, i) => (
                  <div
                    key={event.id || i}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow group relative"
                  >
                    {/* Action Buttons */}
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => handleEdit(event)}
                        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition-colors"
                        title="Edit Event"
                      >
                        <MdEdit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors"
                        title="Delete Event"
                      >
                        <MdDelete size={16} />
                      </button>
                    </div>

                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800 pr-16">
                        {event.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          event.eventstatus === "active"
                            ? "bg-green-100 text-green-800"
                            : event.eventstatus === "upcoming"
                            ? "bg-blue-100 text-blue-800"
                            : event.eventstatus === "completed"
                            ? "bg-gray-100 text-gray-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {event.eventstatus || "upcoming"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          Date
                        </p>
                        <p className="text-gray-800">
                          {event.eventdate || "Not specified"}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          Location
                        </p>
                        <p className="text-gray-800">
                          {event.eventlocation || "Not specified"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-2">
                        Description
                      </p>
                      <p className="text-gray-700">
                        {event.eventdescription || "No description available"}
                      </p>
                    </div>

                    {/* Edit indicator */}
                    {editItem && editItem.id === event.id && (
                      <div className="mt-3 p-2 bg-yellow-100 border border-yellow-300 rounded text-yellow-800 text-sm">
                        Currently editing this event
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📅</div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No Events Found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    No events have been created yet. Click "Add New Event" to
                    create your first event.
                  </p>
                  <button
                    onClick={handleAdd}
                    className="bg-green-600 hover:bg-green-700 transition text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 mx-auto"
                  >
                    <MdAdd size={20} />
                    Create Your First Event
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
