import { motion } from "framer-motion";

export const FloatingElements = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Indigo orb — top left */}
    <motion.div
      animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[10%] left-[8%] w-80 h-80 rounded-full bg-primary/[0.12] blur-[80px]"
    />
    {/* Teal orb — right */}
    <motion.div
      animate={{ y: [0, 20, 0], x: [0, -20, 0], rotate: [0, -3, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute top-[35%] right-[5%] w-96 h-96 rounded-full blur-[100px]"
      style={{ background: "hsl(217 91% 60% / 0.08)" }}
    />
    {/* Indigo orb — bottom */}
    <motion.div
      animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute bottom-[15%] left-[25%] w-72 h-72 rounded-full bg-primary/[0.08] blur-[90px]"
    />
  </div>
);
