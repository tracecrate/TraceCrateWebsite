"use client";

import MediaImage from "@/components/ui/MediaImage";


import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

import { routes } from "@/lib/navigation";
function NavbarView({ path }: { path: string }) {
  const [open, setOpen] = useState(false);

  const active = ["/web-development", "/seo"].includes(path)
    ? "Services"
    : Object.keys(routes).find((name) =>
        name === "Home"
          ? path === "/"
          : path === routes[name] || path.startsWith(`${routes[name]}/`),
      );

  const getHref = (name: string) => routes[name] ?? "/";

  // Close mobile navigation
  const handleNavigation = () => {
    setOpen(false);
  };

  // Open contact modal
  const handleContact = () => {
    setOpen(false);

    window.dispatchEvent(new Event("open-contact-modal"));
  };

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        mx-auto w-full max-w-[1440px]
        px-4 pt-4
        sm:px-8
        md:px-[6%]
        lg:px-[8%] lg:pt-[24px]
      "
    >
      <div
        className="
          relative flex items-center justify-between
          h-[60px] rounded-full bg-white
          pl-5 pr-[5px]
          shadow-[0_5px_15px_rgba(0,0,0,0.07)]
          lg:h-[72px] lg:pl-[32px]
        "
      >
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={handleNavigation}
          className="
            relative z-10 flex shrink-0
            items-center justify-center
          "
        >
          <MediaImage
            src="/tc/logo.webp"
            alt="Trace Crate"
            width={154}
            height={103}
            priority
            className="
              h-[48px] w-auto object-contain
              lg:h-[58px]
            "
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Desktop navigation"
          className="
            absolute left-1/2 top-1/2
            hidden -translate-x-1/2 -translate-y-1/2
            items-center gap-[20px]
            lg:flex xl:gap-[28px]
          "
        >
          {nav.map((name) => {
            const isActive = active === name;

            return (
              <Link
                key={name}
                href={getHref(name)}
                onClick={handleNavigation}
                aria-current={isActive ? "page" : undefined}
                className={`
                  relative flex h-[44px]
                  items-center justify-center
                  whitespace-nowrap
                  leading-none text-black
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-[23px] font-semibold xl:text-[28px]"
                      : "text-[18px] font-normal hover:text-neutral-500 xl:text-[22px]"
                  }
                `}
              >
                {name}

                {/* Active Navigation Dot */}
                {isActive && (
                  <span
                    className="
                      absolute -bottom-[2px]
                      left-1/2 h-[9px] w-[9px]
                      -translate-x-1/2
                      rounded-full bg-black
                      xl:h-[11px] xl:w-[11px]
                    "
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Get Started Button */}
        <button
          type="button"
          onClick={handleContact}
          aria-haspopup="dialog"
          className="
            hidden h-[62px] min-w-[160px]
            shrink-0 items-center justify-center
            rounded-full bg-black
            px-[20px]
            text-[19px] font-semibold
            leading-none text-white
            cursor-pointer
            shadow-[inset_0_0_10px_3px_rgba(255,255,255,0.45)]
            transition-all duration-300
            hover:bg-neutral-900
            active:scale-[0.98]
            lg:inline-flex
            xl:min-w-[190px] xl:px-[24px]
            xl:text-[24px]
          "
        >
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((prev) => !prev)}
          className="
            mr-[5px] flex h-[44px] w-[44px]
            shrink-0 items-center justify-center
            rounded-full border-[2px] border-black
            bg-white text-black
            cursor-pointer
            transition-all duration-300
            active:scale-95 lg:hidden
          "
        >
          {open ? (
            /* Close Icon */
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6L22 22M22 6L6 22"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            /* Menu Icon */
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="5" cy="7" r="1.7" fill="currentColor" />

              <circle cx="5" cy="16" r="1.7" fill="currentColor" />

              <circle cx="5" cy="25" r="1.7" fill="currentColor" />

              <path
                d="M11 7H28M11 16H28M11 25H28"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* Mobile Dropdown Navigation */}
        <div
          id="mobile-navigation"
          inert={!open}
          className={`
            absolute left-0 right-0 top-full mt-3
            origin-top overflow-hidden
            rounded-[24px] bg-white
            shadow-[0_8px_30px_rgba(0,0,0,0.12)]
            transition-all duration-300 ease-in-out
            lg:hidden
            ${
              open
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-3 scale-95 opacity-0"
            }
          `}
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 p-4"
          >
            {nav.map((name) => (
              <Link
                key={name}
                href={getHref(name)}
                onClick={handleNavigation}
                aria-current={active === name ? "page" : undefined}
                className={`
                  flex items-center justify-between
                  rounded-xl px-4 py-3.5
                  text-[16px] text-black
                  transition-colors duration-200
                  ${
                    active === name
                      ? "bg-neutral-100 font-semibold"
                      : "hover:bg-neutral-50"
                  }
                `}
              >
                {name}

                {active === name && (
                  <span
                    className="
                      h-2 w-2 rounded-full bg-black
                    "
                  />
                )}
              </Link>
            ))}

            {/* Mobile Get Started Button */}
            <button
              type="button"
              onClick={handleContact}
              aria-haspopup="dialog"
              className="
                mt-3 flex h-[52px]
                w-full items-center justify-center
                rounded-full bg-black
                px-5 text-[18px]
                font-semibold text-white
                cursor-pointer
                shadow-[inset_0_0_10px_3px_rgba(255,255,255,0.35)]
                transition-all duration-200
                hover:bg-neutral-800
                active:scale-[0.98]
              "
            >
              Get Started
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

function NavbarWithPath() {
  return <NavbarView path={usePathname()} />;
}

export default function Navbar() {
  return (
    <Suspense fallback={<NavbarView path="" />}>
      <NavbarWithPath />
    </Suspense>
  );
}
