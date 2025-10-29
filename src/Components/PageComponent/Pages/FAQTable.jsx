import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdDelete, MdEdit, MdMoreVert, MdVisibility } from "react-icons/md";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";

export default function FaqTable() {
  const navigate = useNavigate();
  const { data, loading, error, refetch } = useGetData(
    "eligibilityrelevantquestions"
  );
  const { deleteData, loading: deleting } = useDeleteData();

  const [openDropdownId, setOpenDropdownId] = useState(null);

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        console.log("Deleting FAQ with ID:", id);
        const result = await deleteData(`eligibilityrelevantquestions/${id}`);
        console.log("Delete success:", result);
        toast.success("Deleted successfully!");
        refetch(); // Immediate refetch instead of setTimeout
      } catch (err) {
        console.error("Delete error:", err);
        toast.error("Delete failed! Check console for details.");
      }
    }
  };

  console.log("Current FAQs data:", data);

  return (
    <div className="w-full py-8">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">FAQ Section</h2>
            <p className="text-sm text-gray-600 mt-1">
              Manage frequently asked questions and their answers.
            </p>
          </div>
          <button
            onClick={() => navigate("/faq/add")}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition duration-200"
          >
            Add FAQ
          </button>
        </div>

        {/* TABLE SECTION */}
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                  #
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-80">
                  Question
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-96">
                  Answer
                </th>
                <th className="py-4 px-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data && data.length > 0 ? (
                data.map((item, index) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50 transition duration-150"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-500">
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm font-medium text-gray-900 line-clamp-2">
                        {item.question}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600 line-clamp-2">
                        {item.answer}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-center relative">
                      <button
                        onClick={() => toggleDropdown(item.id)}
                        className="inline-flex items-center justify-center h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition duration-200"
                      >
                        <MdMoreVert size={18} />
                      </button>

                      {openDropdownId === item.id && (
                        <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                          <button
                            onClick={() => {
                              navigate(`/faq/view/${item.id}`);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-blue-50 flex items-center gap-3 text-blue-600 text-sm transition duration-150"
                          >
                            <MdVisibility size={16} />
                            View
                          </button>
                          <button
                            onClick={() => {
                              navigate(`/faq/edit/${item.id}`);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-green-50 flex items-center gap-3 text-green-600 text-sm transition duration-150"
                          >
                            <MdEdit size={16} />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              handleDelete(item.id);
                              setOpenDropdownId(null);
                            }}
                            disabled={deleting}
                            className="w-full text-left px-4 py-2.5 hover:bg-red-50 flex items-center gap-3 text-red-600 text-sm transition duration-150 disabled:opacity-50"
                          >
                            <MdDelete size={16} />
                            {deleting ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="py-8 px-4 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-lg font-medium text-gray-400 mb-2">
                        No FAQs found
                      </span>
                      <span className="text-sm text-gray-400">
                        Add your first FAQ to get started
                      </span>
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
