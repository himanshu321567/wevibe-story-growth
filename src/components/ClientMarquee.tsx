import { motion } from "framer-motion";
import { useClients } from "@/hooks/use-clients";
import { useAuth } from "@/contexts/AuthContext";
import { Settings2 } from "lucide-react";
import { Link } from "react-router-dom";

const placeholderClients = [
  { id: "p1", name: "Studio Alpha" },
  { id: "p2", name: "Vibe Records" },
  { id: "p3", name: "Pixel Works" },
  { id: "p4", name: "SoundWave" },
  { id: "p5", name: "BrandForge" },
  { id: "p6", name: "CreatorHub" },
];

export const ClientMarquee = () => {
  const { data: clients } = useClients();
  const { isAdmin } = useAuth();

  const items = clients && clients.length > 0 ? clients : placeholderClients;
  const isPlaceholder = !clients || clients.length === 0;
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-8 relative group/marquee">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-16 items-center whitespace-nowrap"
      >
        {doubled.map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            className={`flex-shrink-0 flex items-center gap-3 transition-opacity ${isPlaceholder ? "opacity-20" : "opacity-50 hover:opacity-100"}`}
          >
            {"logo_url" in client && (client as any).logo_url ? (
              <img src={(client as any).logo_url} alt={client.name} className="h-10 w-auto object-contain" />
            ) : (
              <span className="text-lg font-semibold text-muted-foreground tracking-wide">{client.name}</span>
            )}
          </div>
        ))}
      </motion.div>

      {/* Admin overlay */}
      {isAdmin && (
        <Link
          to="/admin"
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/marquee:opacity-100 transition-all duration-300 z-10"
        >
          <div className="glass rounded-xl px-5 py-3 border border-primary/30 flex items-center gap-2.5 shadow-[0_0_30px_hsl(var(--primary)/0.2)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)] transition-all">
            <Settings2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Edit Logos in Admin</span>
          </div>
        </Link>
      )}
    </div>
  );
};
