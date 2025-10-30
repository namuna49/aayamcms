import React from "react";
import useGetData from "../../../lib/GetDatas";
import { MdDelete, MdImage } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import useDeleteData from "../../../lib/DeleteData";
import toast from "react-hot-toast";

export default function Eligibility() {
  const { data, loading, error, refetch } = useGetData(
    "eligibilityherosection"
  );
  const { deleteData, loading: deleting } = useDeleteData();
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleDelete = async (id) => {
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
    <div className="w-full py-10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Eligibility Section</h3>
        <button
          className="px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700"
          onClick={() => navigate("/eligibility/add")}
        >
          Add New
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {data && data.length > 0 ? (
          data.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-4">
                {item.topimageid?.imageurl ? (
                  <img
                    src={item.topimageid.imageurl}
                    alt="top"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-200 flex items-center justify-center rounded-lg">
                    <MdImage className="text-gray-400" />
                  </div>
                )}
                <div>
                  <h4 className="font-medium">{item.title}</h4>
                  <div
                    dangerouslySetInnerHTML={{ __html: item.description }}
                    className="text-sm text-gray-500 line-clamp-1 max-w-lg"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                  onClick={() => navigate(`/eligibility/edit/${item.id}`)}
                >
                  Edit
                </button>
                <button
                  className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                  onClick={() => handleDelete(item.id)}
                  disabled={deleting}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No entries found.</p>
        )}
      </div>
    </div>
  );
}
