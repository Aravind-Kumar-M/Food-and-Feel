import React from "react";
// Components: Formik and its subcomponents help create form structure.
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const FeedbackForm = () => {
  // State (Formik internal state): Formik manages input state internally.
  const initialValues = {
    name: "",
    email: "",
    message: "",
  };

  // Validation Schema using Yup (Form Validation Concept)
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  // Event Handling: handleSubmit is triggered when form is submitted.
  const handleSubmit = (values, { resetForm }) => {
    console.log("Form Data:", values);
    alert("Feedback submitted successfully!");
    resetForm(); // Event Handling: Reset form after submission
  };

  return (
    // JSX: Defines the UI layout structure for the feedback form
    <div className="p-6 bg-white rounded-xl shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Feedback</h2>
      
      {/* Form Handling: Using Formik for managing form state and validation */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {/* JSX inside Formik: Using Formik's <Form> as a wrapper for form fields */}
        <Form className="space-y-4">
          
          {/* Field Component for Name */}
          <div>
            <label className="block text-gray-700">Name</label>
            <Field
              name="name"
              className="w-full p-2 border rounded" // Styling: Tailwind CSS
              placeholder="Your name"
            />
            {/* Conditional Rendering: ErrorMessage shows only when there's a validation error */}
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Field Component for Email */}
          <div>
            <label className="block text-gray-700">Email</label>
            <Field
              name="email"
              type="email"
              className="w-full p-2 border rounded"
              placeholder="Your email"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Field Component for Message */}
          <div>
            <label className="block text-gray-700">Message</label>
            <Field
              as="textarea"
              name="message"
              className="w-full p-2 border rounded"
              placeholder="Your feedback"
              rows="4"
            />
            <ErrorMessage
              name="message"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Event Handling: Button triggers form submission */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default FeedbackForm;
