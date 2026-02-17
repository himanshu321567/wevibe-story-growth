import { motion } from "framer-motion";
import { useClients } from "@/hooks/use-clients";

export const ClientMarquee = () => {
  const { data: clients } = useClients();

  if (!clients || clients.length === 0) return null;

  const doubled = [...clients, ...clients];

  return (
    <div className="overflow-hidden py-8">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-16 items-center whitespace-nowrap"
      >
        {doubled.map((client, i) => (
          <div key={`${client.id}-${i}`} className="flex-shrink-0 flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity">
            {client.logo_url ? (
              <img src={client.logo_url} alt={client.name} className="h-10 w-auto object-contain" />
            ) : (
              <span className="text-lg font-semibold text-muted-foreground tracking-wide">{client.name}</span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
