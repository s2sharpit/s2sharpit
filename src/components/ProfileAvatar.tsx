"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface ProfileAvatarProps {
  src: string;
  alt: string;
}

export default function ProfileAvatar({ src, alt }: ProfileAvatarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isOpen) {
      setIsRendered(true);
      document.body.style.overflow = "hidden";
      // Small delay to allow the browser to register the DOM before animating
      timer = setTimeout(() => setIsAnimate(true), 20);
    } else {
      setIsAnimate(false);
      timer = setTimeout(() => {
        setIsRendered(false);
        document.body.style.overflow = "";
      }, 250); // Matches transition duration
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Restore scroll if component unmounts unexpectedly
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Profile Avatar Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="glass glass-chip glass-press relative w-16 h-16 sm:w-20 sm:h-20 p-1 shrink-0 cursor-pointer group [--radius:9999px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        aria-label="View profile picture in large size"
      >
        <div className="w-full h-full rounded-full overflow-hidden relative">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="80px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </button>

      {/* Lightbox / Dialog */}
      {isRendered &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
              isAnimate
                ? "bg-black/40 backdrop-blur-md opacity-100"
                : "bg-black/0 backdrop-blur-none opacity-0"
            }`}
            onClick={() => setIsOpen(false)}
            aria-modal="true"
            role="dialog"
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="glass glass-chip glass-press fixed top-6 right-6 p-2.5 text-foreground/80 hover:text-foreground cursor-pointer [--radius:9999px]"
              aria-label="Close dialog"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Dialog Content */}
            <div
              className={`glass relative max-w-full max-h-[80vh] aspect-square w-full sm:w-md p-2 [--radius:40px] transition-all duration-500 [transition-timing-function:var(--spring-soft)] cursor-default ${
                isAnimate
                  ? "scale-100 opacity-100 translate-y-0"
                  : "scale-95 opacity-0 translate-y-4"
              }`}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
            >
              <div className="relative h-full w-full overflow-hidden rounded-[32px]">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 768px) 400px, 450px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
