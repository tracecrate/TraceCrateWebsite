"use client";

import MediaImage from "@/components/ui/MediaImage";

import { useEffect, useRef } from "react";
import ContactForm from "./ContactForm";

export default function ContactModal() {
  const ref = useRef<HTMLDialogElement>(null);

  // Close modal
  const closeModal = () => {
    ref.current?.close();
  };

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    // Open modal
    const openModal = () => {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden";
      }
    };

    // Support existing Contact Us links
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const trigger = event.target.closest(
        'a[href$="#contact"], [data-contact-modal]',
      );

      if (!trigger) return;

      event.preventDefault();
      event.stopPropagation();

      openModal();
    };

    // Restore background scrolling
    const handleClose = () => {
      document.body.style.overflow = previousOverflow;
    };

    window.addEventListener("open-contact-modal", openModal);

    document.addEventListener("click", handleClick, true);

    dialog.addEventListener("close", handleClose);

    return () => {
      window.removeEventListener("open-contact-modal", openModal);

      document.removeEventListener("click", handleClick, true);

      dialog.removeEventListener("close", handleClose);

      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      id="contact-modal"
      aria-labelledby="contact-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
      className="
        contact-modal
        fixed inset-0 m-auto
        w-[94vw] max-w-[1100px]
        max-h-[94dvh]
        overflow-hidden
        rounded-[24px]
        border-0 bg-[#f5f5f5]
        p-0 text-black
        shadow-2xl
        backdrop:bg-black/65
        backdrop:backdrop-blur-sm
        md:w-[90vw]
        md:rounded-[32px]
      "
    >
      <div className="flex max-h-[94dvh] min-h-0 flex-col">
        {/* Fixed Modal Header */}
        <header
          className="
            relative z-20 shrink-0
            bg-[#f5f5f5]
            px-6 pb-4 pt-6
            md:px-10 md:pb-4 md:pt-5
            md:text-center
          "
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close contact form"
            className="
              absolute right-4 top-4
              flex h-9 w-9
              cursor-pointer
              items-center justify-center
              rounded-full
              border border-black/15
              bg-white text-black
              transition-all duration-300
              hover:rotate-90
              hover:bg-black hover:text-white
              md:right-5 md:top-5
            "
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>

          {/* Main Heading */}
          <p
            id="contact-title"
            className="
              pr-10
              text-[25px]
              font-semibold
              leading-[1.15]
              tracking-[-0.8px]
              md:pr-0
              md:text-[34px]
              lg:text-[38px]
            "
          >
            Expert Help
            <span className="block text-[#858585]">Whenever you need</span>
          </p>

          <p
            className="
              mx-auto mt-2 hidden
              max-w-[370px]
              text-[11px]
              leading-relaxed
              text-black/60
              md:block
            "
          >
            Your success is our mission — expert support, tailored solutions,
            and real results. Let&apos;s talk.
          </p>
        </header>

        {/* Scrollable Body */}
        <div
          className="
            min-h-0 flex-1
            overflow-y-auto
            overscroll-contain
            px-5 pb-6 pt-2
            md:px-12 md:pb-6
            lg:px-[8%]
            [scrollbar-width:thin]
          "
        >
          <div
            className="
              mx-auto grid
              max-w-[950px]
              items-start gap-7
              md:grid-cols-[1.7fr_1fr]
              md:gap-8
              lg:gap-10
            "
          >
            {/* Contact Form */}
            <div
              className="
                min-w-0 rounded-[20px]
                md:border
                md:border-black/15
                md:p-5
              "
            >
              <p
                className="
                  mb-4
                  text-[20px]
                  font-medium
                  md:mb-3
                  md:text-[23px]
                "
              >
                Get in Touch
              </p>

              <ContactForm onClose={closeModal} />
            </div>

            {/* Contact Information */}
            <aside className="min-w-0">
              {/* Support Image */}
              <div
                className="
                  mb-4 hidden
                  h-[160px] w-full
                  items-center justify-center
                  overflow-hidden
                  rounded-[16px]
                  border-2 border-white
                  md:flex
                "
              >
                <MediaImage
                  src="/tc/contact-support.webp"
                  alt="Customer support"
                  className="
                    h-full w-full
                    object-contain
                    px-4 pt-2
                  "
                />
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center gap-3">
                  <ContactIcon type="email" />

                  <div className="min-w-0">
                    <p className="text-[13px] font-bold">Email</p>

                    <a
                      href="mailto:connect@tracecrate.com"
                      className="
                        break-all text-[12px]
                        text-black/60
                        hover:text-black
                      "
                    >
                      connect@tracecrate.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <ContactIcon type="phone" />

                  <div>
                    <p className="text-[13px] font-bold">Phone</p>

                    <p className="text-[12px] text-black/60">+91 XXXXX XXXXX</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3">
                  <ContactIcon type="location" />

                  <div>
                    <p className="text-[13px] font-bold">Location</p>

                    <p className="text-[12px] text-black/60">Barasat</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function ContactIcon({ type }: { type: "email" | "phone" | "location" }) {
  return (
    <span
      className="
        flex h-[42px] w-[42px]
        shrink-0
        items-center justify-center
        rounded-full bg-black
        text-white
        shadow-[inset_0_0_8px_2px_rgba(255,255,255,0.35)]
      "
    >
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {type === "email" && (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />

            <path d="M3 7L12 13L21 7" />
          </>
        )}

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

        {type === "location" && (
          <>
            <path d="M20 10C20 16 12 22 12 22S4 16 4 10A8 8 0 0 1 20 10Z" />

            <circle cx="12" cy="10" r="3" />
          </>
        )}
      </svg>
    </span>
  );
}
