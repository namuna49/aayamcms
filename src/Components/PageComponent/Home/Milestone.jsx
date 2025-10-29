import React, { useRef, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import useGetData from "../../../lib/GetDatas";
import usePostData from "../../../lib/PostData";
import usePatchData from "../../../lib/PatchData";
import useDeleteData from "../../../lib/DeleteData";

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must not exceed 100 characters"),
  subtitle: Yup.string()
    .required("Subtitle is required")
    .min(2, "Subtitle must be at least 2 characters")
    .max(200, "Subtitle must not exceed 200 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
});

// ✅ Helper component for truncated description
function TruncatedDescription({ htmlContent }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-1">
      <div
        className={`text-gray-700 prose max-w-none transition-all duration-300 ${
          expanded ? "" : "line-clamp-2 overflow-hidden"
        }`}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      <button
        onClick={() => setExpanded(!expanded)}
        className="text-red-600 text-sm font-medium mt-2 focus:outline-none"
      >
        {expanded ? "Show Less" : "Show More"}
      </button>
    </div>
  );
}

export default function MileStone() {
  const editor = useRef(null);
  const { data, loading, error, refetch } = useGetData("aboutusmilestone");
  const { post, load: postLoading } = usePostData();
  const { patch: patchData, load: patchLoading } = usePatchData();
  const { deleteData, loading: deleteLoading } = useDeleteData();

  const [showForm, setShowForm] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const milestoneItem = data && data.length > 0 ? data[0] : null;

  const handleCreate = async (values, { resetForm }) => {
    try {
      console.log("Creating milestone:", values);
      await post("aboutusmilestone", values);
      toast.success("Milestone created successfully!");
      setShowForm(false);
      setIsCreating(false);
      resetForm();
      setTimeout(() => refetch(), 300);
    } catch (err) {
      console.error("Create error:", err);
      toast.error("Create failed! Check console for details.");
    }
  };

  const handleUpdate = async (values, { resetForm }) => {
    try {
      if (!milestoneItem) {
        toast.error("No milestone data found to update!");
        return;
      }

      console.log("Updating milestone:", values);
      console.log("Milestone ID:", milestoneItem.id);

      await patchData("aboutusmilestone", milestoneItem.id, values, () => {
        toast.success("Updated successfully!");
        setShowForm(false);
        setIsCreating(false);
        refetch();
        resetForm();
      });
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed! Check console for details.");
    }
  };

  const handleDelete = async () => {
    try {
      if (!milestoneItem) {
        toast.error("No milestone data found to delete!");
        return;
      }

      if (window.confirm("Are you sure you want to delete this milestone?")) {
        console.log("Deleting milestone ID:", milestoneItem.id);
        await deleteData(`aboutusmilestone/${milestoneItem.id}`);
        toast.success("Deleted successfully!");
        setShowForm(false);
        setIsCreating(false);
        setTimeout(() => refetch(), 300);
      }
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Delete failed! Check console for details.");
    }
  };

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">Milestone</h3>
          <p className="text-sm text-gray-600">
            Manage the title, subtitle, and description for the milestone
            section.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {showForm ? (
              <Formik
                enableReinitialize
                initialValues={{
                  title: milestoneItem?.title || "",
                  subtitle: milestoneItem?.subtitle || "",
                  description: milestoneItem?.description || "",
                }}
                validationSchema={validationSchema}
                onSubmit={milestoneItem ? handleUpdate : handleCreate}
              >
                {({ handleSubmit, setFieldValue, values, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {formFields.map((field, i) => (
                      <div key={i} className="flex flex-col gap-1">
                        <label className="text-sm capitalize font-medium text-gray-700">
                          {field.label} *
                        </label>
                        <Field
                          name={field.name}
                          type={field.type}
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                          className="border border-gray-300 px-4 py-2 rounded-md outline-0 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        />
                        <ErrorMessage
                          name={field.name}
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    ))}

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <JoditEditor
                        ref={editor}
                        value={values.description}
                        onBlur={(newContent) =>
                          setFieldValue("description", newContent)
                        }
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        disabled={patchLoading || postLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading || postLoading
                          ? "Saving..."
                          : milestoneItem
                          ? "Update Milestone"
                          : "Create Milestone"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setIsCreating(false);
                          resetForm();
                        }}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            ) : (
              <div className="space-y-6">
                {milestoneItem ? (
                  <>
                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Title
                          </label>
                          <p className="text-lg font-bold text-gray-800 mt-1">
                            {milestoneItem.title}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Subtitle
                          </label>
                          <p className="text-red-600 font-medium mt-1">
                            {milestoneItem.subtitle}
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-500">
                            Description
                          </label>
                          {/* ✅ Truncated Description here */}
                          <TruncatedDescription
                            htmlContent={milestoneItem.description}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => setShowForm(true)}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Update Milestone
                      </button>

                      <button
                        onClick={handleDelete}
                        disabled={deleteLoading}
                        className="bg-gray-400 hover:bg-gray-500 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        {deleteLoading ? "Deleting..." : "Delete Milestone"}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No milestone found.</p>
                    <p className="text-sm text-gray-400 mt-2">
                      Click "Create Milestone" to add a new milestone entry.
                    </p>

                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() => {
                          setShowForm(true);
                          setIsCreating(true);
                        }}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Create Milestone
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
