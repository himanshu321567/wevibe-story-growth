import { useState, useRef, useEffect } from "react";
import { Check, X, Pencil } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface InlineEditTextProps {
  value: string;
  onSave: (newValue: string) => Promise<void>;
  isAdmin: boolean;
  className?: string;
  as?: "h3" | "p" | "span" | "h2";
  placeholder?: string;
}

export const InlineEditText = ({
  value,
  onSave,
  isAdmin,
  className = "",
  as: Tag = "span",
  placeholder = "Click to edit",
}: InlineEditTextProps) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleSave = async () => {
    if (draft.trim() === value) {
      setEditing(false);
      return;
    }
    setSaving(true);
    try {
      await onSave(draft.trim());
      setEditing(false);
    } catch {
      setDraft(value);
    } finally {
      setSaving(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setDraft(value);
      setEditing(false);
    }
  };

  if (!isAdmin) {
    return <Tag className={className}>{value || placeholder}</Tag>;
  }

  return (
    <div className="relative group/edit inline-flex items-center gap-1.5">
      <AnimatePresence mode="wait">
        {editing ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center gap-1.5"
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              disabled={saving}
              maxLength={200}
              className={cn(
                "bg-primary/5 border border-primary/30 rounded-lg px-3 py-1 text-foreground outline-none focus:border-primary/60 focus:shadow-[0_0_15px_hsl(var(--primary)/0.2)] transition-all",
                className
              )}
              style={{ fontSize: "inherit", fontWeight: "inherit" }}
            />
            <button
              onClick={handleSave}
              className="glass rounded-full p-1 border border-primary/30 hover:bg-primary/20 transition-colors"
            >
              <Check className="w-3.5 h-3.5 text-primary" />
            </button>
            <button
              onClick={() => { setDraft(value); setEditing(false); }}
              className="glass rounded-full p-1 border border-border/50 hover:bg-destructive/20 transition-colors"
            >
              <X className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="display"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 cursor-pointer"
            onClick={() => setEditing(true)}
          >
            <Tag className={className}>{value || placeholder}</Tag>
            <span className="opacity-0 group-hover/edit:opacity-100 transition-opacity">
              <Pencil className="w-3.5 h-3.5 text-primary/60" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
