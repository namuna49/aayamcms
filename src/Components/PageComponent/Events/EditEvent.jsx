import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";
import { MdCloudUpload, MdCalendarToday, MdLocationOn } from "react-icons/md";

const schema = Yup.object().shape({
  title: Yup.string().required("Event title is required"),
  eventstatus: Yup.string().required("Event status is required"),
  eventdate: Yup.string().required("Event date is required"),
  eventlocation: Yup.string().required("Event location is required"),
  eventdescription: Yup.string().required("Event description is required"),
  image: Yup.mixed()
    .test(
      "fileSize",
      "File too large",
      (value) => !value || value.size <= 10 * 1024 * 1024
    )
    .test("fileType", "Unsupported file format", (value) => {
      if (!value) return true;
      return [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ].includes(value.type);
    }),
});

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, refetch } = useGetData(
    `eventsandupdates/${id}`
  );
  const { patch, load: patchLoading } = usePatchData();

  const [previewImage, setPreviewImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    if (data?.eventimageid?.url) setPreviewImage(data.eventimageid.url);
  }, [data]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleImageChange = (e, setFieldValue) => {
    const file = e.currentTarget.files[0];
    if (file) {
      setFieldValue("image", file);
      const reader = new FileReader();
      reader.onload = (ev) => setPreviewImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };
  const handleDrop = (e, setFieldValue) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setFieldValue("image", file);
      const reader = new FileReader();
      reader.onload = (ev) => setPreviewImage(ev.target.result);
      reader.readAsDataURL(file);
    } else toast.error("Please drop a valid image file");
  };

  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("eventstatus", values.eventstatus);
    formData.append("eventdate", values.eventdate);
    formData.append("eventlocation", values.eventlocation);
    formData.append("eventdescription", values.eventdescription);
    if (values.image) formData.append("image", values.image);

    try {
      await patch(`eventsandupdates/${id}`, formData);
      toast.success("Event updated successfully!");
      navigate("/events");
      setTimeout(() => refetch(), 200);
    } catch {
      toast.error("Update failed!");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-6">
        <h2 className="text-xl font-semibold mb-6">Edit Event</h2>

        <Formik
          enableReinitialize
          initialValues={{
            title: data.title || "",
            eventstatus: data.eventstatus || "",
            eventdate: data.eventdate || "",
            eventlocation: data.eventlocation || "",
            eventdescription: data.eventdescription || "",
            image: null,
          }}
          validationSchema={schema}
          onSubmit={handleSubmit}
        >
          {({ handleSubmit, setFieldValue }) => (
            <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Event Title */}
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

              {/* Event Status */}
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

              {/* Event Date & Location */}
              <div className="grid grid-cols-2 gap-4">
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
                    placeholder="Enter location"
                    className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                  />
                  <ErrorMessage
                    name="eventlocation"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Event Description *
                </label>
                <Field
                  as="textarea"
                  name="eventdescription"
                  rows="4"
                  placeholder="Enter event description"
                  className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                />
                <ErrorMessage
                  name="eventdescription"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Image Upload */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Event Image
                </label>
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer ${
                    dragOver
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, setFieldValue)}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, setFieldValue)}
                    className="hidden"
                    id="event-image-upload"
                  />
                  <label
                    htmlFor="event-image-upload"
                    className="cursor-pointer flex flex-col items-center justify-center"
                  >
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg mx-auto border mb-2"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-gray-400">
                        <MdCloudUpload className="text-4xl mb-2" />
                        <p className="text-sm">
                          Click to upload or drag & drop
                        </p>
                      </div>
                    )}
                  </label>
                </div>
                <ErrorMessage
                  name="image"
                  component="div"
                  className="text-red-500 text-sm mt-2"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  type="submit"
                  disabled={patchLoading}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                >
                  {patchLoading ? "Updating..." : "Update Event"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/events")}
                  className="bg-gray-400 hover:bg-gray-500 text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
