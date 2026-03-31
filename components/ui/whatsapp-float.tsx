"use client";

import { motion } from "framer-motion";

const whatsappIntl = "918850137707";

export const WhatsAppFloat = () => {
  return (
    <motion.a
      href={"https://wa.me/" + whatsappIntl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-3 left-3 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/85 bg-[#25D366] text-white shadow-soft backdrop-blur-sm sm:bottom-5 sm:left-5 sm:h-14 sm:w-14"
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.65 }}
      aria-label="Chat on WhatsApp"
    >
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-full border border-white/45"
        animate={{ scale: [1, 1.08, 1], opacity: [0.75, 0.15, 0.75] }}
        transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1FAF57] sm:h-9 sm:w-9">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.02 3.2A12.7 12.7 0 0 0 5.3 22.8L3.9 28l5.33-1.36A12.73 12.73 0 1 0 16.02 3.2zm0 23.16a10.44 10.44 0 0 1-5.31-1.45l-.38-.22-3.16.8.84-3.08-.25-.4a10.45 10.45 0 1 1 8.26 4.35zm5.73-7.83c-.31-.15-1.84-.9-2.13-1-.28-.1-.5-.15-.71.15-.2.3-.8 1-.97 1.2-.18.2-.36.22-.67.08-.31-.15-1.31-.48-2.5-1.53-.92-.82-1.54-1.84-1.72-2.14-.18-.3-.02-.46.13-.62.14-.14.31-.37.46-.56.15-.2.2-.32.31-.53.1-.2.05-.39-.03-.54-.08-.15-.71-1.71-.98-2.35-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.53.08-.8.39-.28.3-1.06 1.04-1.06 2.54 0 1.5 1.08 2.95 1.23 3.15.15.2 2.12 3.25 5.13 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.08 1.84-.75 2.1-1.48.26-.74.26-1.37.18-1.5-.08-.13-.28-.2-.59-.36z"
          />
        </svg>
      </span>
    </motion.a>
  );
};
