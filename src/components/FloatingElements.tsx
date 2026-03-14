import { motion } from "framer-motion";

export const FloatingElements = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-primary/[0.04] blur-3xl"
    />
    <motion.div
      animate={{ y: [0, 20, 0], x: [0, -20, 0], rotate: [0, -3, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute top-[40%] right-[8%] w-96 h-96 rounded-full bg-accent/[0.04] blur-3xl"
    />
    <motion.div
      animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute bottom-[20%] left-[20%] w-64 h-64 rounded-full bg-primary/[0.03] blur-3xl"
    />
  </div>
);
