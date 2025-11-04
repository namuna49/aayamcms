import React from "react";
import useGetData from "../../../lib/GetDatas";
import { MdDelete, MdImage, MdEdit, MdAdd } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import useDeleteData from "../../../lib/DeleteData";
import toast from "react-hot-toast";

export default function Eligibility() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilityherosection"
  );
  const { deleteData, loading: deleting } = useDeleteData();
  const navigate = useNavigate();

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-lg mb-2"></div>
          <p className="text-gray-600">Error: {error.message}</p>
        </div>
      </div>
    );

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await deleteData(`eligibilityherosection/${id}`);
      toast.success("Deleted successfully!");
      refetch();
    } catch (err) {
      toast.error("Delete failed!");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Eligibility Section
          </h1>
          <p className="text-gray-600">Manage your eligibility content here</p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col gap-4">
            {data && data.length > 0 ? (
              data.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all duration-300 bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {item.topimageid?.imageurl ? (
                      <div className="relative">
                        <img
                          src={item.topimageid.imageurl}
                          alt="top"
                          className="w-16 h-16 object-cover rounded-xl shadow-sm border"
                        />
                        <div className="absolute -top-1 -right-1 w-4 h-4  rounded-full border-2 border-white"></div>
                      </div>
                    ) : (
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center rounded-xl border">
                        <MdImage className="text-gray-400 text-xl" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 text-lg mb-1">
                        {item.title}
                      </h4>
                      <div
                        dangerouslySetInnerHTML={{ __html: item.description }}
                        className="text-sm text-gray-600 line-clamp-2 leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-1 text-sm"
                      onClick={() => navigate(`/eligibility/edit/${item.id}`)}
                    >
                      <MdEdit size={16} />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      className="p-2 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
                      onClick={() => handleDelete(item.id)}
                      disabled={deleting}
                    >
                      <MdDelete size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MdImage className="text-gray-400 text-3xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No entries found
                </h3>
                <p className="text-gray-500 mb-6">
                  Get started by adding your first eligibility section
                </p>
                {/* Uncomment if you want to add the Add New button back */}
                {/* <button
                  className="px-6 py-3 bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-full hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-2 mx-auto"
                  onClick={() => navigate("/eligibility/add")}
                >
                  <MdAdd size={20} />
                  Add New Section
                </button> */}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
