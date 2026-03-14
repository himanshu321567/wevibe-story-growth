import { motion, AnimatePresence } from "framer-motion";
import { Pencil, PencilOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useEditMode } from "@/contexts/EditModeContext";

export const EditModeToggle = () => {
  const { isAdmin } = useAuth();
  const { editMode, setEditMode } = useEditMode();

  if (!isAdmin) return null;

  return (
    <AnimatePresence>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setEditMode(!editMode)}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl shadow-lg transition-all duration-300 ${
          editMode
            ? "bg-primary text-primary-foreground shadow-primary"
            : "glass border-primary/30 text-foreground hover:border-primary/60"
        }`}
      >
        {editMode ? (
          <PencilOff className="w-4 h-4" />
        ) : (
          <Pencil className="w-4 h-4" />
        )}
        <span className="text-sm font-semibold">
          {editMode ? "Exit Edit Mode" : "Edit Mode"}
        </span>
      </motion.button>
    </AnimatePresence>
  );
};
