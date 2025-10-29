import React, { useState, useEffect, useRef } from "react";
import { MdDelete, MdEdit, MdMoreVert, MdVisibility } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";

export default function EventsTable() {
  const { data, loading, error, refetch } = useGetData("eventsandupdates");
  const { deleteData } = useDeleteData();
  const navigate = useNavigate();

  const eventsData = Array.isArray(data) ? data : [];
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        openDropdownId &&
        !dropdownRefs.current[openDropdownId]?.contains(e.target)
      ) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdownId]);

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteData(`eventsandupdates/${id}`);
      toast.success("Deleted successfully!");
      setTimeout(() => refetch(), 300);
    } catch {
      toast.error("Delete failed!");
    }
  };

  if (loading)
    return <p className="text-gray-500 text-center py-8">Loading...</p>;
  if (error)
    return (
      <p className="text-red-500 text-center py-8">Error: {error.message}</p>
    );

  return (
    <div className="w-full py-8">
      <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Events & Updates</h2>
          <button
            onClick={() => navigate("/addevent")}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition duration-200"
          >
            Add Event
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Image",
                  "Title",
                  "Status",
                  "Date",
                  "Location",
                  "Description",
                  "Actions",
                ].map((header, i) => (
                  <th
                    key={i}
                    className={`py-4 px-5 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 ${
                      header === "Actions" ? "text-center" : ""
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {eventsData.length > 0 ? (
                eventsData.map((event) => (
                  <tr
                    key={event.id}
                    className="hover:bg-gray-50 transition duration-150 text-sm"
                  >
                    {/* Image */}
                    <td className="py-3 px-5">
                      {event.eventimageid?.imageurl ? (
                        <img
                          src={event.eventimageid.imageurl}
                          alt={event.title}
                          className="w-14 h-14 object-cover rounded-lg border border-gray-200 shadow-sm"
                        />
                      ) : (
                        <div className="w-14 h-14 flex items-center justify-center bg-gray-100 border border-gray-200 rounded-lg text-xs text-gray-400">
                          No Image
                        </div>
                      )}
                    </td>

                    {/* Title */}
                    <td className="py-3 px-5 font-medium text-gray-800">
                      {event.title}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          event.eventstatus?.toLowerCase() === "upcoming"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {event.eventstatus || "—"}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-5 text-gray-600">
                      {event.eventdate
                        ? new Date(event.eventdate).toLocaleDateString()
                        : "—"}
                    </td>

                    {/* Location */}
                    <td className="py-3 px-5 text-gray-700">
                      {event.eventlocation || "—"}
                    </td>

                    {/* Description */}
                    <td className="py-3 px-5 text-gray-600 max-w-xs line-clamp-2">
                      {event.eventdescription || "—"}
                    </td>

                    {/* Actions */}
                    <td
                      className="py-3 px-5 text-center relative"
                      ref={(el) => (dropdownRefs.current[event.id] = el)}
                    >
                      <button
                        onClick={() => toggleDropdown(event.id)}
                        className="inline-flex items-center justify-center h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition duration-200"
                      >
                        <MdMoreVert size={18} />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdownId === event.id && (
                        <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-1">
                          <button
                            onClick={() => {
                              navigate(`/view/event/${event.id}`);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-blue-700 text-sm transition duration-150"
                          >
                            <MdVisibility size={16} /> View
                          </button>
                          <button
                            onClick={() => {
                              navigate(`/edit/event/${event.id}`);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-green-700 text-sm transition duration-150"
                          >
                            <MdEdit size={16} /> Edit
                          </button>
                          <button
                            onClick={() => {
                              handleDelete(event.id);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-red-600 text-sm transition duration-150"
                          >
                            <MdDelete size={16} /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="py-16 px-4 text-center text-gray-400"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center mb-4">
                        <span className="text-3xl">📅</span>
                      </div>
                      <p className="text-lg font-semibold text-gray-500 mb-2">
                        No Events Found
                      </p>
                      <p className="text-sm text-gray-400 mb-4">
                        Add your first event to get started
                      </p>
                      <button
                        onClick={() => navigate("/addevent")}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-5 rounded-lg transition duration-200"
                      >
                        Add Event
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
