import React from "react";

export default function MylaLogo({ config, className = "" }) {
  const logoText = config?.logoText ?? "Myla";
  const logoSubtitle = config?.logoSubtitle ?? "BOUTIQUE • MADURAI";
  const logoImage = config?.logoImage ?? "";
  const showButterfly = config?.showButterfly ?? true;
  const storeName = config?.name ?? "Myla Boutique";

  return (
    <a
      href="#home"
      className={`inline-flex flex-col items-start leading-none group ${className}`}
    >
      {logoImage ? (
        <div className="flex items-center gap-2.5">
          <img
            src={logoImage}
            alt={storeName}
            className="h-10 sm:h-12 w-auto max-w-[160px] object-contain"
          />
          {logoSubtitle && (
            <span className="hidden sm:inline-block text-[9px] font-semibold tracking-[0.22em] uppercase text-neutral-500">
              {logoSubtitle}
            </span>
          )}
        </div>
      ) : (
        <>
          <div className="relative flex items-center">
            <span className="font-script-display text-3xl sm:text-4xl text-neutral-900 tracking-wide">
              {logoText || "Boutique"}
            </span>
            {showButterfly && (
              <svg
                viewBox="0 0 32 28"
                className="w-5 h-5 -mt-4 ml-0.5 text-[var(--brand-primary)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M15.8 14.2C13.6 10.1 8.4 6.5 4.2 8.2c-3 1.2-2.6 5.6.5 7.4 2.4 1.4 5.9 1.1 8.8-.1-2.5 1.8-4.7 4.7-3.4 7.3 1.1 2.1 4.4 1.9 5.7-.4.2-.4.4-.9.4-1.4.1.5.2 1 .4 1.4 1.3 2.3 4.6 2.5 5.7.4 1.3-2.6-.9-5.5-3.4-7.3 2.9 1.2 6.4 1.5 8.8.1 3.1-1.8 3.5-6.2.5-7.4-4.2-1.7-9.4 1.9-11.6 6-.1.2-.3.2-.4 0z" />
              </svg>
            )}
          </div>
          {logoSubtitle && (
            <span className="text-[9px] font-semibold tracking-[0.26em] uppercase text-neutral-500 -mt-0.5 pl-0.5">
              {logoSubtitle}
            </span>
          )}
        </>
      )}
    </a>
  );
}
