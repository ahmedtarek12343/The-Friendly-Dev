import React from "react";
import type { Route } from "./+types";
import { Form } from "react-router";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required";
  if (!email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Email is invalid";
  if (!subject) errors.subject = "Subject is required";

  if (Object.keys(errors).length > 0) {
    return { message: "Form validation failed", errors };
  }

  const data = {
    name,
    email,
    subject,
    message,
  };

  return { message: "Form submitted successfully", data };
}

const ContactPage = ({ actionData }: Route.ComponentProps) => {
  const errors = actionData?.errors || {};
  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">
        Contact Me
      </h2>

      {actionData?.message &&
        (actionData.message === "Form submitted successfully" ? (
          <p className="mb-6 text-center p-4 bg-green-200 rounded-lg border-2 border-green-900 text-green-700">
            {actionData.message}
          </p>
        ) : (
          <p className="mb-6 text-center p-4 bg-red-200 rounded-lg border-2 border-red-900 text-red-700">
            {actionData.message}
          </p>
        ))}
      <Form method="post" className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-white"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="mt-1 block py-2 px-4 w-full border border-gray-7
            00 bg-gray-800 text-gray-100 rounded-lg shadow-sm"
          />
          {errors.name && (
            <p className="text-red-500 text-sm bg-red-100 border-2 border-red-800 p-1 rounded my-2 px-2 w-full">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-white"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="mt-1 block py-2 px-4 w-full border border-gray-7
            00 bg-gray-800 text-gray-100 rounded-lg shadow-sm"
          />
          {errors.email && (
            <p className="text-red-500 text-sm bg-red-100 border-2 border-red-800 p-1 rounded my-2 px-2 w-full">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-white"
          >
            Subject
          </label>
          <input
            type="subject"
            id="subject"
            name="subject"
            className="mt-1 block py-2 px-4 w-full border border-gray-7
            00 bg-gray-800 text-gray-100 rounded-lg shadow-sm"
          />
          {errors.subject && (
            <p className="text-red-500 text-sm bg-red-100 border-2 border-red-800 p-1 rounded my-2 px-2 w-full">
              {errors.subject}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-white"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="mt-1 block py-2 px-4 w-full border border-gray-7
            00 bg-gray-800 text-gray-100 rounded-lg shadow-sm"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Send Message
        </button>
      </Form>
    </div>
  );
};

export default ContactPage;
