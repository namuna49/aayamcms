import React, { useState, useRef, useEffect } from "react";
import {
  MdDelete,
  MdEdit,
  MdMoreVert,
  MdVisibility,
  MdAdd,
} from "react-icons/md";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaLink } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import useDeleteData from "../../../lib/DeleteData";
import usePatchData from "../../../lib/PatchData";
import ViewTeam from "./ViewTeam";
import EditTeamForm from "./EditTeam";

export default function TeamTable() {
  const { data, loading, error, refetch } = useGetData("aboutusteams");
  const { deleteData, loading: deleting } = useDeleteData();
  const { patchData, load: patchLoading } = usePatchData();
  const navigate = useNavigate();

  const teamData = Array.isArray(data) ? data : [];
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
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
    if (!window.confirm("Are you sure you want to delete this team member?")) {
      return;
    }

    try {
      await deleteData(`aboutusteams/${id}`);
      toast.success("Team member deleted successfully!");
      setOpenDropdownId(null);
      refetch();
    } catch {
      toast.error("Delete failed!");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
      </div>
    );
  if (error)
    return (
      <div className="text-center py-8 text-red-600">
        Error: {error.message}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Team Management
          </h1>
          <p className="text-gray-600">
            Manage your team members' profiles and information
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-white">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Team Members
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {teamData.length} member{teamData.length !== 1 ? "s" : ""}{" "}
                  total
                </p>
              </div>
              <button
                onClick={() => navigate("/addteam")}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
              >
                <MdAdd size={18} />
                <span>Add Team Member</span>
              </button>
            </div>
          </div>

          {/* Table Content */}
          <div className="p-6">
            {teamData.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Team Member
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Position
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Social Links
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {teamData.map((member) => (
                      <tr
                        key={member.id}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        {/* Profile & Name */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                              {member.imageid?.imageurl ? (
                                <img
                                  src={member.imageid.imageurl}
                                  alt={member.name}
                                  className="w-12 h-12 rounded-lg object-cover border border-gray-200 shadow-sm"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center">
                                  <span className="text-xs text-gray-400">
                                    No Image
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-gray-900 truncate max-w-[150px]">
                                {member.name}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Position */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-red-600 font-medium bg-red-50 px-3 py-1 rounded-full inline-block">
                            {member.position}
                          </div>
                        </td>

                        {/* Description */}
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-600 line-clamp-2 max-w-xs">
                            {member.description}
                          </div>
                        </td>

                        {/* Social Links with Icons */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex justify-center items-center space-x-2">
                            {member.facebooklink ? (
                              <a
                                href={member.facebooklink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-8 h-8 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                                title="Facebook"
                              >
                                <FaFacebookF size={12} />
                              </a>
                            ) : (
                              <div className="w-8 h-8 bg-gray-100 text-gray-400 rounded-lg flex items-center justify-center">
                                <FaFacebookF size={12} />
                              </div>
                            )}

                            {member.instagramlink ? (
                              <a
                                href={member.instagramlink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-8 h-8 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition-colors duration-200"
                                title="Instagram"
                              >
                                <FaInstagram size={12} />
                              </a>
                            ) : (
                              <div className="w-8 h-8 bg-gray-100 text-gray-400 rounded-lg flex items-center justify-center">
                                <FaInstagram size={12} />
                              </div>
                            )}

                            {member.linkedinlink ? (
                              <a
                                href={member.linkedinlink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200"
                                title="LinkedIn"
                              >
                                <FaLinkedinIn size={12} />
                              </a>
                            ) : (
                              <div className="w-8 h-8 bg-gray-100 text-gray-400 rounded-lg flex items-center justify-center">
                                <FaLinkedinIn size={12} />
                              </div>
                            )}

                            {!member.facebooklink &&
                              !member.instagramlink &&
                              !member.linkedinlink && (
                                <div className="flex items-center space-x-1 text-gray-400">
                                  <FaLink size={10} />
                                  <span className="text-xs">No links</span>
                                </div>
                              )}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div
                            ref={(el) => (dropdownRefs.current[member.id] = el)}
                            className="relative inline-block"
                          >
                            <button
                              onClick={() => toggleDropdown(member.id)}
                              className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors duration-200"
                            >
                              <MdMoreVert size={16} />
                            </button>

                            {openDropdownId === member.id && (
                              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-2 transform translate-y-1">
                                <button
                                  onClick={() => {
                                    setViewItem(member);
                                    setOpenDropdownId(null);
                                  }}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                >
                                  <MdVisibility
                                    className="text-blue-600 flex-shrink-0"
                                    size={16}
                                  />
                                  <span>View Details</span>
                                </button>
                                <button
                                  onClick={() => {
                                    setEditItem(member);
                                    setOpenDropdownId(null);
                                  }}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                                >
                                  <MdEdit
                                    className="text-green-600 flex-shrink-0"
                                    size={16}
                                  />
                                  <span>Edit Member</span>
                                </button>
                                <button
                                  onClick={() => handleDelete(member.id)}
                                  disabled={deleting}
                                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <MdDelete
                                    className="text-red-600 flex-shrink-0"
                                    size={16}
                                  />
                                  <span>
                                    {deleting ? "Deleting..." : "Delete Member"}
                                  </span>
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">👥</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Team Members
                </h3>
                <p className="text-gray-600 mb-6">
                  Get started by adding your first team member.
                </p>
                <button
                  onClick={() => navigate("/addteam")}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors inline-flex items-center gap-2"
                >
                  <MdAdd size={18} />
                  <span>Add Your First Team Member</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {viewItem && (
          <ViewTeam member={viewItem} onClose={() => setViewItem(null)} />
        )}

        {editItem && (
          <EditTeamForm
            member={editItem}
            onClose={() => setEditItem(null)}
            onUpdate={refetch}
          />
        )}
      </div>
    </div>
  );
}
