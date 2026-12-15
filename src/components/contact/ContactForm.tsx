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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = () => {
    setSent(true);
  };

  if (sent) {
    return (
      <div
        id="success_message"
        className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-[4px]"
      >
        Your message has been sent successfully!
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
            {...register("name", { required: true, validate: (v) => v.trim().length > 0 })}
            className={`${baseInput} ${errors.name ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Your Email"
            {...register("email", {
              required: true,
              validate: (v) => v.trim().length > 0 && v.includes("@"),
            })}
            className={`${baseInput} ${errors.email ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Your Phone"
            {...register("phone", { required: true, validate: (v) => v.trim().length > 0 })}
            className={`${baseInput} ${errors.phone ? "!border-b !border-b-[#ff0000]" : ""}`}
          />
        </div>

        <div>
          <textarea
            placeholder="Your Message"
            {...register("message", { required: true, validate: (v) => v.trim().length > 0 })}
            className={`${baseInput} h-[100px] ${
              errors.message ? "!border-b !border-b-[#ff0000]" : ""
            }`}
          />
        </div>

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
