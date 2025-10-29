import React from "react";
import {
  MdPerson,
  MdWork,
  MdDescription,
  MdLink,
  MdClose,
} from "react-icons/md";

export default function ViewTeam({ member, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Team Member Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <MdClose size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Image and Basic Info */}
          <div className="flex items-start gap-6">
            <img
              src={member.imageid?.imageurl}
              alt={member.name}
              className="w-24 h-24 rounded-lg object-cover border border-gray-200"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <MdPerson className="text-red-600" size={20} />
                <h3 className="text-2xl font-bold text-gray-900">
                  {member.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <MdWork className="text-red-600" size={16} />
                <span className="text-lg text-red-600 font-semibold">
                  {member.position}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MdDescription className="text-red-600" size={20} />
              <label className="text-lg font-semibold text-gray-700">
                Description
              </label>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-700 leading-relaxed">
                {member.description}
              </p>
            </div>
          </div>

          {/* Social Links */}
          {(member.facebooklink ||
            member.instagramlink ||
            member.linkedinlink) && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <MdLink className="text-red-600" size={20} />
                <label className="text-lg font-semibold text-gray-700">
                  Social Links
                </label>
              </div>
              <div className="flex gap-4">
                {member.facebooklink && (
                  <a
                    href={member.facebooklink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Facebook
                  </a>
                )}
                {member.instagramlink && (
                  <a
                    href={member.instagramlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors font-medium"
                  >
                    Instagram
                  </a>
                )}
                {member.linkedinlink && (
                  <a
                    href={member.linkedinlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-800 text-white px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors font-medium"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
