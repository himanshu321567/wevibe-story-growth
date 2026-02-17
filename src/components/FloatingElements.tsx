import { motion } from "framer-motion";

export const FloatingElements = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      animate={{ y: [0, -30, 0], x: [0, 15, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-primary/5 blur-3xl"
    />
    <motion.div
      animate={{ y: [0, 20, 0], x: [0, -20, 0], rotate: [0, -3, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute top-[40%] right-[8%] w-96 h-96 rounded-full bg-secondary/5 blur-3xl"
    />
    <motion.div
      animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute bottom-[20%] left-[20%] w-64 h-64 rounded-full bg-accent/5 blur-3xl"
    />
    {/* Grid pattern */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:40px_40px]" />
  </div>
);
