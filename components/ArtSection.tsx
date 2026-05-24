"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MistReveal from "./MistReveal";

interface Props {
  title: string;
  art_title: string;
  subtitle: string;
  description: string;
  image: string;
  details?: string;
  mobile?: boolean;
}

export default function ArtSection({
  title,
  art_title,
  subtitle,
  description,
  image,
  details,
  mobile = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <section
        className={`
          relative
          ${mobile ? "min-h-screen px-8 py-24" : "min-h-screen px-8 lg:px-24"}
          flex items-center justify-center
        `}
      >
        <div
          className={`
            grid gap-16 items-center w-full max-w-7xl
            ${mobile ? "grid-cols-1" : "lg:grid-cols-2"}
          `}
        >
          {/* TEXT */}
          <MistReveal>
            <div>
              <p className="uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-5">
                {subtitle}
              </p>

              <h2 className="font-serif text-5xl lg:text-7xl mb-10">
                {title}
              </h2>

              <p className="text-lg leading-relaxed text-neutral-700">
                {description}
              </p>
            </div>
          </MistReveal>

          {/* IMAGE */}
          <MistReveal delay={0.2}>
            <div className="flex justify-center">
              <motion.button
                whileHover={{
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                onClick={() => setIsOpen(true)}
                className="
                  relative
                  group
                  cursor-zoom-in
                  outline-none
                "
              >
                <img
                  src={image}
                  alt={title}
                  className="
                    object-contain
                    max-h-[60vh]
                    rounded-sm
                    shadow-2xl
                    transition-all
                    duration-500
                    group-hover:shadow-[0_20px_80px_rgba(0,0,0,0.25)]
                  "
                />

                {/* Hover Label */}
                <div
                  className="
                    absolute
                    bottom-4
                    right-4
                    bg-black/70
                    text-white
                    text-xs
                    uppercase
                    tracking-[0.25em]
                    px-4
                    py-2
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-300
                    backdrop-blur-sm
                  "
                >
                  View Artwork
                </div>
              </motion.button>
            </div>
          </MistReveal>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="
              fixed
              inset-0
              z-50
              bg-black/90
              backdrop-blur-md
              flex
              items-center
              justify-center
              p-6
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="
                max-w-7xl
                w-full
                grid
                lg:grid-cols-[1.5fr_0.7fr]
                gap-10
                items-center
              "
              initial={{
                scale: 0.92,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.95,
                opacity: 0,
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* LARGE IMAGE */}
              <div className="flex justify-center">
                <img
                  src={image}
                  alt={art_title}
                  className="
                    max-h-[85vh]
                    w-auto
                    object-contain
                    rounded-sm
                    shadow-2xl
                  "
                />
              </div>

              {/* DETAILS */}
              <div className="text-white">
                <p className="uppercase tracking-[0.35em] text-sm text-[#D4AF37] mb-5">
                  Artwork Details
                </p>

                <h3 className="font-serif text-5xl mb-8">
                  {art_title}
                </h3>

                {details && (
                  <p className="text-neutral-400 leading-relaxed">
                    {details}
                  </p>
                )}

                <button
                  onClick={() => setIsOpen(false)}
                  className="
                    mt-10
                    border
                    border-white/20
                    px-6
                    py-3
                    uppercase
                    tracking-[0.2em]
                    text-sm
                    hover:bg-white
                    hover:text-black
                    transition-all
                    duration-300
                  "
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}