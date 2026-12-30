"use client";

import { useState, useId } from "react";
import type { FormEvent } from "react";
import toast from "react-hot-toast";
import { sendEnquiry } from "@/lib/api";

interface ContactFormProps {
  onClose?: () => void;
}

const fields = [
  ["first", "Your first name"],
  ["last", "Your last name"],
  ["email", "Enter your email"],
  ["phone", "Phone (optional)"],
  ["subject", "Subject"],
  ["message", "Type your message"],
];

function check(v: Record<string, string>) {
  const e: Record<string, string> = {};

  if (!v.first) {
    e.first = "First name is required";
  }

  if (`${v.first} ${v.last}`.length > 100) {
    e.last = "Name is too long";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
    e.email = "Enter a valid email";
  }

  if (v.phone && !/^[0-9+\-\s]{7,20}$/.test(v.phone)) {
    e.phone = "Enter a valid phone number";
  }

  if (!v.subject) {
    e.subject = "Subject is required";
  }

  if (v.message.length < 10) {
    e.message = "Write at least 10 characters";
  }

  return e;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const formId = useId();

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const v = Object.fromEntries(
      fields.map(([n]) => [n, String(formData.get(n) ?? "").trim()]),
    );

    const found = check(v);

    setErrors(found);

    // Validation failed: keep modal open
    if (Object.keys(found).length) {
      return;
    }

    setBusy(true);

    try {
      const res = await sendEnquiry({
        name: `${v.first} ${v.last}`.trim(),
        email: v.email,
        phone: v.phone,
        message: `Subject: ${v.subject}\n\n${v.message}`,
      });

      const data = await res.json().catch(() => ({}));

      const message =
        typeof data?.message === "string" ? data.message : undefined;

      if (res.ok) {
        // Reset form after successful submission
        form.reset();
        setErrors({});

        // Close contact modal
        onClose?.();

        // Display success notification
        toast.success(message ?? "Thank you! We will contact you shortly.", {
          duration: 4500,
        });
      } else {
        // Close modal after failed API response
        onClose?.();

        // Display error notification
        toast.error(
          res.status === 429
            ? "Too many attempts. Please wait a minute."
            : (message ?? "Something went wrong. Please try again."),
          {
            duration: 5000,
          },
        );
      }
    } catch {
      // Close modal on network failure
      onClose?.();

      toast.error("Could not reach the server. Please try again.", {
        duration: 5000,
      });
    } finally {
      setBusy(false);
    }
  }

  const inputClass = `
    h-[44px] w-full
    rounded-[10px]
    border bg-white
    pl-[36px] pr-3
    text-[13px]
    font-normal text-black
    placeholder:text-[#999999]
    shadow-[0_2px_8px_rgba(0,0,0,0.04)]
    outline-none
    transition-all duration-200
    focus:ring-2 focus:ring-black/5
    md:h-[38px]
    md:text-[12px]
  `;

  return (
    <form
      onSubmit={submit}
      noValidate
      className="
        grid grid-cols-1
        gap-3 text-left
        md:grid-cols-2
        md:gap-2.5
      "
    >
      {fields.map(([n, label]) => {
        const isMessage = n === "message";

        const errorId = `${formId}-${n}-error`;

        const props = {
          name: n,
          placeholder: label,
          "aria-label": label,
          "aria-invalid": !!errors[n],
          "aria-describedby": errors[n] ? errorId : undefined,
          disabled: busy,

          onChange: () => {
            if (errors[n]) {
              setErrors((prev) => {
                const next = { ...prev };
                delete next[n];
                return next;
              });
            }
          },
        };

        return (
          <div
            key={n}
            className={`
              min-w-0
              ${["first", "last"].includes(n) ? "" : "md:col-span-2"}
            `}
          >
            <div className="relative">
              {/* Field Icon */}
              <span
                className={`
                  pointer-events-none
                  absolute left-3
                  flex items-center
                  justify-center
                  text-[#888888]
                  ${isMessage ? "top-3" : "top-1/2 -translate-y-1/2"}
                `}
              >
                <FieldIcon type={n} />
              </span>

              {/* Message Field */}
              {isMessage ? (
                <textarea
                  {...props}
                  rows={4}
                  maxLength={1700}
                  className={`
                    block h-[135px]
                    w-full resize-none
                    rounded-[12px]
                    border bg-white
                    py-3 pl-[36px] pr-3
                    text-[13px] text-black
                    placeholder:text-[#999999]
                    shadow-[0_2px_8px_rgba(0,0,0,0.04)]
                    outline-none
                    transition-all duration-200
                    focus:ring-2 focus:ring-black/5
                    md:h-[105px]
                    md:text-[12px]
                    ${
                      errors[n]
                        ? "border-red-400"
                        : "border-transparent focus:border-black/20"
                    }
                  `}
                />
              ) : (
                <input
                  {...props}
                  type={
                    n === "email" ? "email" : n === "phone" ? "tel" : "text"
                  }
                  autoComplete={
                    n === "first"
                      ? "given-name"
                      : n === "last"
                        ? "family-name"
                        : n === "email"
                          ? "email"
                          : n === "phone"
                            ? "tel"
                            : undefined
                  }
                  maxLength={n === "phone" ? 20 : 150}
                  className={`
                    ${inputClass}
                    ${
                      errors[n]
                        ? "border-red-400"
                        : "border-transparent focus:border-black/20"
                    }
                  `}
                />
              )}
            </div>

            {/* Validation Error */}
            {errors[n] && (
              <p
                id={errorId}
                className="
                  px-2 pt-1
                  text-[10px]
                  font-medium text-red-600
                "
              >
                {errors[n]}
              </p>
            )}
          </div>
        );
      })}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={busy}
        aria-busy={busy}
        className="
          mt-1 flex h-[42px]
          w-full items-center
          justify-center gap-2
          rounded-full
          border border-[#555555]
          bg-black px-5
          text-[13px]
          font-semibold text-white
          shadow-[inset_0_0_9px_2px_rgba(255,255,255,0.35)]
          transition-all duration-300
          hover:bg-neutral-900
          active:scale-[0.98]
          disabled:cursor-not-allowed
          disabled:opacity-60
          md:col-span-2
          md:h-[38px]
        "
      >
        {busy && (
          <span
            aria-hidden="true"
            className="
              h-4 w-4 animate-spin
              rounded-full
              border-2 border-white/30
              border-t-white
            "
          />
        )}

        {busy ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}

/* ==========================================
   FIELD ICON COMPONENT
========================================== */

function FieldIcon({ type }: { type: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Name Icon */}
      {(type === "first" || type === "last") && (
        <>
          <circle cx="12" cy="7" r="4" fill="currentColor" stroke="none" />

          <path
            d="M4 21V18C4 14.5 7.5 13 12 13
            C16.5 13 20 14.5 20 18V21Z"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {/* Email Icon */}
      {type === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />

          <path d="M3 7L12 13L21 7" />
        </>
      )}

      {/* Phone Icon */}
      {type === "phone" && (
        <path
          d="M22 16.9V20A2 2 0 0 1 19.8 22
          C10.5 21 3 13.5 2 4.2
          A2 2 0 0 1 4 2H7.1
          A2 2 0 0 1 9.1 3.7L9.8 7
          A2 2 0 0 1 9.2 9L7.8 10.4
          A16 16 0 0 0 13.6 16.2L15 14.8
          A2 2 0 0 1 17 14.2L20.3 14.9
          A2 2 0 0 1 22 16.9Z"
        />
      )}

      {/* Subject Icon */}
      {type === "subject" && (
        <>
          <path d="M12 20H21" />

          <path d="M16 4L20 8L8 20L3 21L4 16Z" />

          <path d="M13 7L17 11" />
        </>
      )}

      {/* Message Icon */}
      {type === "message" && (
        <>
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />

          <path d="M22 2L11 13" />
        </>
      )}
    </svg>
  );
}
