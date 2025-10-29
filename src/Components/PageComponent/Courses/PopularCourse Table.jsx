import React, { useState, useRef, useEffect } from "react";
import { MdDelete, MdEdit, MdMoreVert, MdVisibility } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import ViewPopularCourse from "./ViewPopularCourse";

export default function PopularCourseTable() {
  const { data, loading, error, refetch } = useGetData("popularcourses");
  const { deleteData, loading: deleting } = useDeleteData();
  const navigate = useNavigate();

  const coursesData = Array.isArray(data) ? data : [];
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openDropdownId &&
        !dropdownRefs.current[openDropdownId]?.contains(event.target)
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
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      await deleteData(`popularcourses/${id}`);
      toast.success("Course deleted successfully!");
      setOpenDropdownId(null);
      refetch();
    } catch {
      toast.error("Delete failed!");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="w-full py-8">
      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Popular Courses</h2>
          <button
            onClick={() => navigate("/addpopularcourse")}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2.5 px-6 rounded-lg transition duration-200"
          >
            Add Course
          </button>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                  Image
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                  Course
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                  Type
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48">
                  Title
                </th>
                <th className="py-4 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-64">
                  Description
                </th>
                <th className="py-4 px-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {coursesData.length > 0 ? (
                coursesData.map((course) => (
                  <tr
                    key={course.id}
                    className="hover:bg-gray-50 transition duration-150"
                  >
                    <td className="py-3 px-4 whitespace-nowrap">
                      {course.imageid?.imageurl ? (
                        <img
                          src={course.imageid.imageurl}
                          alt={course.course}
                          className="w-12 h-12 object-cover rounded-md border border-gray-300"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-md border border-gray-300 flex items-center justify-center">
                          <span className="text-xs text-gray-400">
                            No Image
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900 text-sm">
                        {course.course}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {course.coursetype}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm font-medium text-gray-900 line-clamp-2">
                        {course.coursetitle}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600 line-clamp-2">
                        {course.coursedescription || "—"}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-center relative">
                      <div ref={(el) => (dropdownRefs.current[course.id] = el)}>
                        <button
                          onClick={() => toggleDropdown(course.id)}
                          className="inline-flex items-center justify-center h-8 w-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition duration-200"
                        >
                          <MdMoreVert size={18} />
                        </button>

                        {openDropdownId === course.id && (
                          <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
                            <button
                              onClick={() => {
                                setViewItem(course);
                                setOpenDropdownId(null);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-gray-700 text-sm transition duration-150"
                            >
                              <MdVisibility
                                size={16}
                                className="text-blue-600"
                              />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                navigate(`/edit/popularcourse/${course.id}`);
                                setOpenDropdownId(null);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-gray-700 text-sm transition duration-150"
                            >
                              <MdEdit size={16} className="text-green-600" />
                              Edit Course
                            </button>
                            <button
                              onClick={() => handleDelete(course.id)}
                              disabled={deleting}
                              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 flex items-center gap-3 text-gray-700 text-sm transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <MdDelete size={16} className="text-red-600" />
                              {deleting ? "Deleting..." : "Delete Course"}
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-12 px-4 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                        <span className="text-2xl">📚</span>
                      </div>
                      <span className="text-lg font-medium text-gray-400 mb-2">
                        No courses found
                      </span>
                      <span className="text-sm text-gray-400 mb-4">
                        Add your first course to get started
                      </span>
                      <button
                        onClick={() => navigate("/addpopularcourse")}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition duration-200"
                      >
                        Add First Course
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {viewItem && (
          <ViewPopularCourse
            course={viewItem}
            onClose={() => setViewItem(null)}
          />
        )}
      </div>
    </div>
  );
}
