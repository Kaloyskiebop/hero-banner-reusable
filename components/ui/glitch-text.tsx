"use client";

import { motion } from "framer-motion";

export function GlitchText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  // TIMELINE EXPLAINED:
  // The animation runs for 8 seconds.
  // 0% - 30%  -> Silence
  // 30% - 35% -> Small Jitter (Low Intensity)
  // 35% - 85% -> Silence
  // 85% - 90% -> BIG GLITCH (High Intensity)
  // 90% - 100% -> Silence

  const glitchDuration = 8;

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Glitch Layer 1 - Gray/Zinc offset */}
      <motion.span
        className="absolute top-0 left-0 -z-10 opacity-70 text-zinc-500"
        aria-hidden="true"
        animate={{
          // The sequence of X movements: 0 -> small -> 0 -> BIG -> 0
          x: [0, 0, 2, -2, 0, 0, 8, -8, 4, -4, 0, 0],
          // The sequence of Vertical movements
          y: [0, 0, 1, -1, 0, 0, -4, 4, 0, 0],
          // The sequence of Slicing
          clipPath: [
            "inset(0% 0 0% 0)",         // 1. Normal
            "inset(0% 0 0% 0)",         // 2. Wait...
            "inset(20% 0 60% 0)",       // 3. Small Slice
            "inset(80% 0 5% 0)",        // 4. Small Slice
            "inset(0% 0 0% 0)",         // 5. Normal
            "inset(0% 0 0% 0)",         // 6. Wait...
            "inset(10% 0 80% 0)",       // 7. BIG Slice Top
            "inset(40% 0 10% 0)",       // 8. BIG Slice Middle
            "inset(80% 0 5% 0)",        // 9. BIG Slice Bottom
            "inset(0% 0 0% 0)",         // 10. Normal
            "inset(0% 0 0% 0)",         // 11. End
          ],
        }}
        transition={{
          duration: glitchDuration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          times: [
            0,    // Start
            0.3,  // Wait until 30% (Silence)
            0.32, // Quick Glitch Start
            0.34, // Quick Glitch End
            0.36, // Back to Normal
            0.85, // Wait until 85% (Long Silence)
            0.86, // INTENSE Glitch Start
            0.88, // INTENSE Glitch Mid
            0.9,  // INTENSE Glitch End
            0.92, // Back to Normal
            1     // End
          ],
        }}
      >
        {text}
      </motion.span>

      {/* Glitch Layer 2 - Lighter Gray offset (Moves opposite way) */}
      <motion.span
        className="absolute top-0 left-0 -z-10 opacity-70 text-gray-400"
        aria-hidden="true"
        animate={{
          x: [0, 0, -2, 2, 0, 0, -8, 8, -4, 4, 0, 0],
          y: [0, 0, -1, 1, 0, 0, 4, -4, 0, 0],
          clipPath: [
            "inset(0% 0 0% 0)",
            "inset(0% 0 0% 0)",
            "inset(60% 0 20% 0)", // Different slices than layer 1
            "inset(5% 0 80% 0)",
            "inset(0% 0 0% 0)",
            "inset(0% 0 0% 0)",
            "inset(80% 0 10% 0)",
            "inset(10% 0 40% 0)",
            "inset(5% 0 80% 0)",
            "inset(0% 0 0% 0)",
            "inset(0% 0 0% 0)",
          ],
        }}
        transition={{
          duration: glitchDuration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          times: [
            0, 0.3, 0.32, 0.34, 0.36, 0.85, 0.86, 0.88, 0.9, 0.92, 1
          ],
        }}
      >
        {text}
      </motion.span>

      {/* Main text */}
      <span className="relative z-10 text-white">{text}</span>
    </span>
  );
}