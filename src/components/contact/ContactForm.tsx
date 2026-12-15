"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setServerError(data.error || "Unable to send message.");
        return;
      }
      setSent(true);
    } catch {
      setServerError("Network error while sending your message.");
    }
  };

  if (sent) {
    return (
      <div
        id="success_message"
        className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-900"
      >
        Your inquiry has been received! Our studio team will reach out shortly.
      </div>
    );
  }

  const baseInput =
    "w-full p-[10px] border border-black/5 bg-black/[0.025] rounded-[6px] text-[var(--heading-font-color)] outline-none transition-colors focus:border-[var(--primary-color)]";

  return (
    <form id="contact_form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Your Name"
            aria-label="Your Name"
            {...register("name", {
              required: "Please enter your name.",
              validate: (v) => v.trim().length > 0 || "Please enter your name.",
            })}
            className={`${baseInput} ${errors.name ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
          {errors.name && (
            <p className="mt-1 mb-0 text-[13px] text-red-700">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="Your Email"
            aria-label="Your Email"
            {...register("email", {
              required: "Please enter your email address.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address.",
              },
            })}
            className={`${baseInput} ${errors.email ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
          {errors.email && (
            <p className="mt-1 mb-0 text-[13px] text-red-700">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            placeholder="Your Phone"
            aria-label="Your Phone"
            {...register("phone", {
              required: "Please enter your phone number.",
              validate: (v) =>
                v.trim().length > 0 || "Please enter your phone number.",
            })}
            className={`${baseInput} ${errors.phone ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
          {errors.phone && (
            <p className="mt-1 mb-0 text-[13px] text-red-700">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <textarea
            placeholder="Your Message"
            aria-label="Your Message"
            {...register("message", {
              required: "Please enter your project details.",
              validate: (v) =>
                v.trim().length > 0 || "Please enter your project details.",
            })}
            className={`${baseInput} h-[100px] ${
              errors.message ? "!border-b !border-b-[#ff0000]" : ""
            }`}
          />
          {errors.message && (
            <p className="mt-1 mb-0 text-[13px] text-red-700">{errors.message.message}</p>
          )}
        </div>

        {serverError && (
          <div className="px-4 py-2.5 bg-red-950/5 border-l-2 border-red-700 text-red-800 text-[14px]">
            {serverError}
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-main w-full"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </div>
    </form>
  );
}
