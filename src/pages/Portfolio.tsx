import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card3D } from "@/components/Card3D";
import { FloatingElements } from "@/components/FloatingElements";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  image_url: string | null;
  client_name: string | null;
}

const categories = ["All", "Content", "Podcasts", "Music", "Events"];

const Portfolio = () => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from("portfolio_projects")
        .select("id, title, description, category, image_url, client_name")
        .eq("is_published", true)
        .order("created_at", { ascending: false });
      setProjects(data || []);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <PageLayout>
      <section className="py-24 md:py-32 relative overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-6 mb-16">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground border border-primary/20">
              Our Work
            </div>
            <h1 className="text-5xl md:text-7xl font-bold">
              Our <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Check out our latest projects and creative work.
            </p>
          </AnimatedSection>

          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                    : "glass text-muted-foreground hover:text-foreground border border-border/50 hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>

          {loading ? (
            <div className="text-center text-muted-foreground py-20">Loading projects...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center text-muted-foreground py-20">
              <p className="text-xl">No projects yet. Stay tuned!</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <Card3D className="group cursor-pointer" >
                      <div
                        onClick={() => setSelectedProject(project)}
                        className="glass rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)] transition-all duration-500"
                      >
                        {project.image_url ? (
                          <div className="aspect-video overflow-hidden">
                            <img
                              src={project.image_url}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          <div className="aspect-video bg-gradient-hero opacity-20" />
                        )}
                        <div className="p-6 space-y-2">
                          {project.category && (
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.category}</span>
                          )}
                          <h3 className="text-xl font-bold">{project.title}</h3>
                          {project.description && (
                            <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>
                          )}
                        </div>
                      </div>
                    </Card3D>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotateX: 5 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotateX: -5 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-primary/20"
            >
              {selectedProject.image_url && (
                <img src={selectedProject.image_url} alt={selectedProject.title} className="w-full h-64 object-cover rounded-t-2xl" />
              )}
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    {selectedProject.category && (
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">{selectedProject.category}</span>
                    )}
                    <h2 className="text-3xl font-bold mt-1">{selectedProject.title}</h2>
                  </div>
                  <button onClick={() => setSelectedProject(null)} className="glass rounded-full p-2 hover:bg-muted transition-colors border border-border/50">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {selectedProject.client_name && (
                  <p className="text-sm text-muted-foreground">Client: {selectedProject.client_name}</p>
                )}
                {selectedProject.description && (
                  <p className="text-muted-foreground leading-relaxed">{selectedProject.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Portfolio;
