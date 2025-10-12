import React, { useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import useGetData from "../../../lib/GetDatas";
import usePatchData from "../../../lib/PatchData";

const schema = Yup.object().shape({
  subtitle: Yup.string().required("Subtitle is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
});

export default function OurPartners() {
  const { data, loading, error, refetch } = useGetData("ourpartners");
  const { patchData, load: patchLoading } = usePatchData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleUpdate = async (values) => {
    try {
      // Get the first partners item
      const partnersItem = data && data.length > 0 ? data[0] : null;

      if (!partnersItem) {
        toast.error("No data found to update!");
        return;
      }

      await patchData(`ourpartners/${partnersItem.id}`, values);
      toast.success("Updated successfully!");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed!");
      console.error("Update error:", err);
    }
  };

  // Get the first partners item
  const partnersItem = data && data.length > 0 ? data[0] : null;

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Partners Section
          </h3>
          <p className="text-sm text-gray-600">
            Update partners section content including subtitle, title, and
            description.
          </p>
        </div>

        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            {!partnersItem ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No partners data found.</p>
              </div>
            ) : (
              <Formik
                enableReinitialize
                initialValues={{
                  subtitle: partnersItem?.subtitle || "",
                  title: partnersItem?.title || "",
                  description: partnersItem?.description || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ handleSubmit, resetForm }) => (
                  <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle *
                      </label>
                      <Field
                        name="subtitle"
                        type="text"
                        placeholder="Enter subtitle"
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage
                        name="subtitle"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-gray-700">
                        Title *
                      </label>
                      <Field
                        name="title"
                        type="text"
                        placeholder="Enter title"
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
                        Description *
                      </label>
                      <Field
                        as="textarea"
                        name="description"
                        placeholder="Enter description"
                        rows={4}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0 resize-vertical"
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
                        disabled={patchLoading}
                        className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {patchLoading
                          ? "Updating..."
                          : "Update Partners Section"}
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
