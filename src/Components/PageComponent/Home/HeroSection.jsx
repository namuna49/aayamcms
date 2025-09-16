import React, { useRef } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as yup from 'yup';
import { BsImages } from 'react-icons/bs';
import useGetData from '../../../lib/GetDatas';
import toast from 'react-hot-toast';
import JoditEditor from 'jodit-react';

const schema = yup.object().shape({
  imageid: yup.string().required("Image is required"),
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  description: yup.string().required("Description is required"),
});

export default function HeroSection() {
  const editor = useRef(null);
  const { loading, error, data } = useGetData(`herosection`);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error....</p>;

  const formFields = [
    { name: "title", label: "Title", type: "text" },
    { name: "subtitle", label: "Subtitle", type: "text" },
  ];

  return (
    <div className="w-full">
      <div className="flex justify-between w-11/12 mx-auto gap-10">
        {/* Left Description */}
        <div>
          <h3 className="text-xl font-semibold border-b-2 w-fit border-red-600 mb-2">HeroSection</h3>
          <p className="text-sm text-gray-600">Enter the title, image, subtitle, and description.</p>
        </div>

        {/* Right Form */}
        <div className='w-2/3'>
          <div className="w-full flex flex-col gap-12 bg-white rounded-xl shadow-xl p-6">
            <Formik
              enableReinitialize
              initialValues={{
                imageid: data?.[0]?.herosectionimageid?.id || '',
                imageUrl: data?.[0]?.herosectionimageid?.imageurl || '',
                title: data?.[0]?.title || '',
                subtitle: data?.[0]?.subtitle || '',
                description: data?.[0]?.description || '',
              }}
              validationSchema={schema}
              onSubmit={(values, { resetForm }) => {
                try {
                  console.log(values);
                  toast.success('HeroSection updated successfully');
                  resetForm();
                } catch (err) {
                  toast.error('Something went wrong. Please try again.');
                  console.error(err);
                }
              }}
            >
              {({ handleSubmit, setFieldValue, values }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">

                  {/* Image */}
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="event-image"
                      className="cursor-pointer border border-dashed h-48 flex items-center justify-center rounded-md overflow-hidden"
                    >
                      {values.imageUrl ? (
                        <img
                          src={values.imageUrl}
                          alt="preview"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <BsImages className="text-gray-300 text-5xl" />
                      )}
                    </label>
                    <input
                      id="event-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFieldValue("imageid", file);
                          setFieldValue("imageUrl", URL.createObjectURL(file));
                        }
                      }}
                    />
                    <ErrorMessage name="imageid" component="div" className="text-red-500 text-sm" />
                  </div>

                  {/* Title & Subtitle */}
                  {formFields.map((field, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <label className="text-sm capitalize font-medium text-gray-700">{field.label} *</label>
                      <Field
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.label}`}
                        className="border border-gray-300 px-4 py-2 rounded-md outline-0"
                      />
                      <ErrorMessage name={field.name} component="div" className="text-red-500 text-sm" />
                    </div>
                  ))}

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Description *</label>
                    <JoditEditor
                      ref={editor}
                      value={values.description}
                      onBlur={(newContent) => setFieldValue("description", newContent)}
                    />
                    <ErrorMessage name="description" component="div" className="text-red-500 text-sm" />
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      Submit
                    </button>
                  </div>

                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
