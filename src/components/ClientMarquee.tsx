import { motion } from "framer-motion";
import { useClients } from "@/hooks/use-clients";
import { useAuth } from "@/contexts/AuthContext";
import { Settings2 } from "lucide-react";
import { Link } from "react-router-dom";

const techLogos = [
  { id: "g1", name: "Google" },
  { id: "g2", name: "Amazon" },
  { id: "g3", name: "Meta" },
  { id: "g4", name: "Netflix" },
  { id: "g5", name: "Microsoft" },
];

export const ClientMarquee = () => {
  const { data: clients } = useClients();
  const { isAdmin } = useAuth();

  const items = clients && clients.length > 0 ? clients : techLogos;
  const isPlaceholder = !clients || clients.length === 0;
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-8 relative group/marquee">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex gap-20 items-center whitespace-nowrap"
      >
        {doubled.map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            className={`flex-shrink-0 flex items-center gap-3 transition-all duration-500 ${
              isPlaceholder
                ? "opacity-20 grayscale hover:opacity-60 hover:grayscale-0"
                : "opacity-40 grayscale hover:opacity-100 hover:grayscale-0"
            }`}
          >
            {"logo_url" in client && (client as any).logo_url ? (
              <img src={(client as any).logo_url} alt={client.name} className="h-10 w-auto object-contain" />
            ) : (
              <span className="text-xl font-bold text-muted-foreground tracking-widest uppercase">{client.name}</span>
            )}
          </div>
        ))}
      </motion.div>

      {isAdmin && (
        <Link
          to="/admin"
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/marquee:opacity-100 transition-all duration-300 z-10"
        >
          <div className="glass rounded-xl px-5 py-3 border border-primary/30 flex items-center gap-2.5 shadow-primary hover:shadow-glow transition-all">
            <Settings2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Edit Logos in Admin</span>
          </div>
        </Link>
      )}
    </div>
  );
};
