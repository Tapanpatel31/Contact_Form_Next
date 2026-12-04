"use client";

import Form from "next/form";

export default function ContactForm({ action }) {
  return (
    <>
      <Form action={action} className="space-y-4 flex flex-col w-96">
        <input
          name="name"
          placeholder="Enter your name"
          className="border rounded p-2"
        />
        <input
          name="email"
          placeholder="Enter your email"
          className="border rounded p-2"
        />
        <textarea
          name="message"
          placeholder="Enter your message here"
          className="border rounded p-2"
        />
        <button type="submit" className="bg-blue-600 rounded-3xl text-white px-4 py-4">Submit</button>
      </Form>
    </>
  );
}
