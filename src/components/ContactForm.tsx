"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-neutral-200 bg-white px-8 py-12 text-center">
        <p className="font-serif text-2xl font-light text-neutral-900">
          Thank you for reaching out.
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          Your message has been received. I&apos;ll respond within 48 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-xs uppercase tracking-[0.2em] text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label
            htmlFor="home-name"
            className="block text-[11px] uppercase tracking-[0.2em] text-neutral-500"
          >
            Name
          </label>
          <input
            id="home-name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className="mt-2 block w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="home-email"
            className="block text-[11px] uppercase tracking-[0.2em] text-neutral-500"
          >
            Email
          </label>
          <input
            id="home-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="mt-2 block w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="home-message"
          className="block text-[11px] uppercase tracking-[0.2em] text-neutral-500"
        >
          Message
        </label>
        <textarea
          id="home-message"
          name="message"
          rows={4}
          required
          placeholder="Tell me about your project, dates, and location..."
          className="mt-2 block w-full resize-none border-b border-neutral-300 bg-transparent py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center border border-neutral-900 bg-neutral-900 px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-900"
        >
          Send Inquiry
        </button>
      </div>
    </form>
  );
}
