import { useState, type FormEvent } from "react";
import { institution } from "@/content/institution";

/**
 * Not yet wired to a backend/mail service — deliberately. Rather than fake a
 * "message sent" success state, submitting shows the user how to reach PCC
 * directly today. Wire this up to a real inbox/CMS before launch.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-xl border border-pcc-green-200 bg-pcc-green-50 p-6">
        <h3 className="text-base font-semibold text-pcc-green-950">
          This inquiry form isn't connected to a backend yet
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pcc-green-900/80">
          Your message wasn't sent — this form is a layout placeholder
          pending a real mail/CMS integration. In the meantime, please reach
          PCC directly at{" "}
          <a href={`mailto:${institution.contactEmail}`} className="font-medium text-pcc-green-700 underline">
            {institution.contactEmail}
          </a>{" "}
          or {institution.contactPhone}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-pcc-green-700 hover:underline"
        >
          Back to form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-pcc-green-950">
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 block w-full rounded-md border border-pcc-green-200 px-3 py-2 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-pcc-green-950">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 block w-full rounded-md border border-pcc-green-200 px-3 py-2 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-pcc-green-950">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          className="mt-1.5 block w-full rounded-md border border-pcc-green-200 px-3 py-2 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-pcc-green-950">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="mt-1.5 block w-full rounded-md border border-pcc-green-200 px-3 py-2 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-fit items-center justify-center rounded-md bg-pcc-green-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-700 active:scale-[0.98]"
      >
        Send Inquiry
      </button>
    </form>
  );
}
