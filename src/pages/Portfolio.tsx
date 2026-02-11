import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  image_url: string | null;
  client_name: string | null;
}

const Portfolio = () => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">We Vibe Media</span>
          </Link>
          <Link to="/"><Button variant="outline" size="sm" className="gap-2"><ArrowLeft className="w-4 h-4" /> Home</Button></Link>
        </div>
      </nav>

      <main className="pt-24 pb-16 container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Our <span className="bg-gradient-primary bg-clip-text text-transparent">Portfolio</span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Check out our latest work and projects.</p>
        </div>

        {loading ? (
          <div className="text-center text-muted-foreground">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="text-center text-muted-foreground py-20">
            <p className="text-xl">No projects yet. Stay tuned!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-lg transition-all">
                {project.image_url && (
                  <div className="aspect-video overflow-hidden">
                    <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  </div>
                )}
                <div className="p-6 space-y-2">
                  {project.category && <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.category}</span>}
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  {project.description && <p className="text-muted-foreground text-sm">{project.description}</p>}
                  {project.client_name && <p className="text-xs text-muted-foreground">Client: {project.client_name}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Portfolio;
