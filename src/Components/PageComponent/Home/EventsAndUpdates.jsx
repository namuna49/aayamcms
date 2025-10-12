import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import useGetData from "../../../lib/GetDatas";
import { MdDelete } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Event title is required"),
  eventstatus: Yup.string().required("Event status is required"),
  eventdate: Yup.string().required("Event date is required"),
  eventlocation: Yup.string().required("Event location is required"),
  eventdescription: Yup.string().required("Event description is required"),
});
export default function EventsAndUpdates() {
  const { data, loading, error } = useGetData("eventsandupdates");
  const [editItem, setEditItem] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Event and Updates
          </h3>
          <p className="text-sm text-gray-600">
            Manage events with title, status, date, location, and description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                title: editItem ? editItem.title : "",
                eventstatus: editItem ? editItem.eventstatus : "",
                eventdate: editItem ? editItem.eventdate : "",
                eventlocation: editItem ? editItem.eventlocation : "",
                eventdescription: editItem ? editItem.eventdescription : "",
              }}
              validationSchema={schema}
              onSubmit={(values, { resetForm }) => {
                console.log("Submit values:", values);
                resetForm();
                setEditItem(null);
              }}
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Title */}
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
                      Event Status *
                    </label>
                    <Field
                      name="eventstatus"
                      type="text"
                      placeholder="Enter event status"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="eventstatus"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  {/* Event Date */}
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

                  {/* Event Location */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Event Location *
                    </label>
                    <Field
                      name="eventlocation"
                      type="text"
                      placeholder="Enter location"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                    />
                    <ErrorMessage
                      name="eventlocation"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  {/* Event Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Event Description *
                    </label>
                    <Field
                      name="eventdescription"
                      as="textarea"
                      placeholder="Enter event description"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-0 h-24"
                    />
                    <ErrorMessage
                      name="eventdescription"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>
                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem ? "Update" : "Submit"}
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

                  {/* Cards List */}
                  <div className="grid grid-cols-3 gap-5 mt-6">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-clip 
                          w-full rounded-md shadow-md flex flex-col"
                      >
                        <div className="h-32 bg-gray-300 flex items-center justify-center text-gray-600 text-sm">
                          {val.eventimageid?.url ? "Image" : "No Image"}
                        </div>

                        <div className="p-3 flex flex-col gap-2">
                          <h4 className="text-md font-semibold text-gray-800">
                            {val.title}
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-3">
                            {val.eventdescription}
                          </p>
                          <span className="text-xs text-gray-500">
                            {val.eventlocation} •{" "}
                            {new Date(val.eventdate).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-blue-600 font-medium">
                            Status: {val.eventstatus}
                          </span>
                        </div>

                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-700 ease-in-out">
                          <div
                            onClick={() => console.log("Delete", val.id)}
                            className="h-10 w-10 cursor-pointer text-red-600 bg-white flex items-center justify-center"
                          >
                            <MdDelete />
                          </div>

                          <div
                            onClick={() => setEditItem(val)}
                            className="h-10 w-16 cursor-pointer text-gray-700 bg-white flex items-center justify-center font-medium rounded"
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
