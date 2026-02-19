import { useState, useRef } from "react";
import { Camera, Plus, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface InlineImageUploadProps {
  currentUrl: string | null;
  onUploaded: (url: string) => Promise<void>;
  isAdmin: boolean;
  bucket?: string;
  folder?: string;
  className?: string;
  overlayClassName?: string;
  iconSize?: "sm" | "md" | "lg";
  variant?: "camera" | "plus";
  children?: React.ReactNode;
}

export const InlineImageUpload = ({
  currentUrl,
  onUploaded,
  isAdmin,
  bucket = "media",
  folder = "uploads",
  className = "",
  overlayClassName = "",
  iconSize = "md",
  variant = "camera",
  children,
}: InlineImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const sizes = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-7 h-7" };
  const Icon = variant === "plus" ? Plus : Camera;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "File too large", description: "Max 5MB", variant: "destructive" });
      return;
    }

    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${folder}/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
      await onUploaded(publicUrl);
      toast({ title: "Uploaded!", description: "Image updated successfully." });
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  if (!isAdmin) return <>{children}</>;

  return (
    <div className={cn("relative group/upload", className)}>
      {children}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
        className={cn(
          "absolute glass rounded-full p-1.5 border border-primary/40 shadow-[0_0_15px_hsl(var(--primary)/0.3)] opacity-0 group-hover/upload:opacity-100 transition-all duration-300 hover:bg-primary/20 z-10",
          overlayClassName
        )}
      >
        {uploading ? (
          <Loader2 className={cn(sizes[iconSize], "text-primary animate-spin")} />
        ) : (
          <Icon className={cn(sizes[iconSize], "text-primary")} />
        )}
      </motion.button>
    </div>
  );
};
