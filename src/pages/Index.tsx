import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageLayout } from "@/components/PageLayout";
import { Card3D } from "@/components/Card3D";
import { FloatingElements } from "@/components/FloatingElements";
import { ClientMarquee } from "@/components/ClientMarquee";
import { InlineEditText } from "@/components/InlineEditText";
import { InlineImageUpload } from "@/components/InlineImageUpload";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, TrendingUp, Mic, Video, Camera, Star, ChevronLeft, ChevronRight, Crown, Quote, Plus, User } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { useTeam } from "@/hooks/use-team";
import { useTestimonials } from "@/hooks/use-testimonials";
import { useAuth } from "@/contexts/AuthContext";
import { useEditMode } from "@/contexts/EditModeContext";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-image.jpg";
import growthContent from "@/assets/growth-content.jpg";
import podcastStudio from "@/assets/podcast-studio.jpg";
import musicVideo from "@/assets/music-video.jpg";
import eventsShoot from "@/assets/events-shoot.jpg";

const services = [
  { title: "Growth-Led Content", description: "Strategic content planning that drives real results.", icon: TrendingUp, image: growthContent },
  { title: "Podcast Production", description: "End-to-end podcast support with professional quality.", icon: Mic, image: podcastStudio },
  { title: "Music Videos", description: "Cinematic shoots with visual storytelling.", icon: Video, image: musicVideo },
  { title: "Events & Shoots", description: "Coverage that captures energy and engagement.", icon: Camera, image: eventsShoot },
];

const insightPreviews = [
  {
    id: "preview-growth-led-content",
    title: "The Science of Growth-Led Content",
    excerpt: "A thoughtful strategy turns content into a growth engine—connecting audience retention with meaningful business results.",
    cover_image_url: growthContent,
    slug: null,
  },
  {
    id: "preview-podcast-production",
    title: "Why Every Brand Needs a Podcast in 2026",
    excerpt: "Long-form audio and video give brands room to build trust, with professional production and smart distribution doing the heavy lifting.",
    cover_image_url: podcastStudio,
    slug: null,
  },
  {
    id: "preview-cinematic-impact",
    title: "Cinematic Impact: Music Videos and Live Events",
    excerpt: "High-end visuals and honest event coverage turn fleeting moments into stories audiences can feel and remember.",
    cover_image_url: musicVideo,
    slug: null,
  },
];

const placeholderTestimonials = [
  { id: "p1", name: "Alex Rivera", role: "Content Creator", text: "Working with this team completely transformed our brand presence. The results speak for themselves.", rating: 5 },
  { id: "p2", name: "Sarah Chen", role: "Indie Artist", text: "Their cinematic approach to music videos is unmatched. Every frame tells a story.", rating: 5 },
  { id: "p3", name: "Marcus Johnson", role: "Podcast Host", text: "From concept to launch, they handled everything with incredible professionalism.", rating: 5 },
];

const stats = [
  { value: "100K+", label: "Followers Grown" },
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "24/7", label: "Creative Support" },
];

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const { data: settings } = useSiteSettings();
  const { data: team } = useTeam();
  const { data: dbTestimonials } = useTestimonials();
  const { isAdmin } = useAuth();
  const { editMode } = useEditMode();
  const canEdit = isAdmin && editMode;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [portfolioPreview, setPortfolioPreview] = useState<any[]>([]);
  const { data: insightPosts = [], isLoading: isLoadingInsights } = useQuery({
    queryKey: ["homepage-insights"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, excerpt, cover_image_url, slug, created_at")
        .eq("is_published", true)
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      return data || [];
    },
  });
  const displayedInsights = insightPosts.length > 0 ? insightPosts : insightPreviews;
  const showingInsightPreviews = insightPosts.length === 0;
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const testimonials = dbTestimonials && dbTestimonials.length > 0 ? dbTestimonials : placeholderTestimonials;
  const isPlaceholderTestimonials = !dbTestimonials || dbTestimonials.length === 0;
  const founder = team?.find((m) => m.is_founder);
  const teamMembers = team?.filter((m) => !m.is_founder) || [];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    supabase
      .from("portfolio_projects")
      .select("id, title, category, image_url")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(6)
      .then(({ data }) => setPortfolioPreview(data || []));
  }, []);

  const updateTeamMember = async (id: string, updates: Record<string, any>) => {
    const { error } = await supabase.from("team_members").update(updates).eq("id", id);
    if (error) throw error;
    queryClient.invalidateQueries({ queryKey: ["team-members"] });
  };

  const addEmptyTeamMember = async () => {
    const { error } = await supabase.from("team_members").insert({
      name: "New Member",
      role: "Team Role",
      is_published: true,
      display_order: (team?.length || 0) + 1,
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      queryClient.invalidateQueries({ queryKey: ["team-members"] });
      toast({ title: "Added!", description: "New team member created. Click to edit." });
    }
  };

  const updateSiteSettings = async (updates: Record<string, any>) => {
    if (!settings?.id) {
      const { error } = await supabase.from("site_settings").insert(updates);
      if (error) throw error;
    } else {
      const { error } = await supabase.from("site_settings").update(updates).eq("id", settings.id);
      if (error) throw error;
    }
    queryClient.invalidateQueries({ queryKey: ["site-settings"] });
  };

  const updateInsightPost = async (id: string, field: "title" | "excerpt" | "cover_image_url", value: string) => {
    const { error } = await supabase.from("blog_posts").update({ [field]: value }).eq("id", id);
    if (error) throw error;
    queryClient.invalidateQueries({ queryKey: ["homepage-insights"] });
    queryClient.invalidateQueries({ queryKey: ["blog-posts"] });
  };

  // Build team display: real members + empty placeholder cards for admin
  const displayTeamCards = () => {
    const cards = teamMembers.slice(0, 4);
    const emptySlots = editMode ? Math.max(0, 3 - cards.length) : 0;
    return { cards, emptySlots };
  };

  const { cards: teamCards, emptySlots } = displayTeamCards();

  return (
    <PageLayout>
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <FloatingElements />
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img src={heroImage} alt="We Vibe Media creative studio" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto space-y-8"
            style={{ perspective: 1000 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground border border-primary/20"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
              ✨ Storytelling & Digital Growth Agency
            </motion.div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05]">
              {editMode ? (
                <>
                  <InlineEditText
                    value={settings?.hero_title || "We Vibe Media"}
                    onSave={(v) => updateSiteSettings({ hero_title: v })}
                    isAdmin={editMode}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold"
                  />
                  {" — "}
                  <InlineEditText
                    value={settings?.hero_subtitle || "Stories that grow creators & brands"}
                    onSave={(v) => updateSiteSettings({ hero_subtitle: v })}
                    isAdmin={editMode}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold gradient-text"
                  />
                </>
              ) : (
                <>
                  {settings?.hero_title || "We Vibe Media"} —{" "}
                  <span className="gradient-text">{settings?.hero_subtitle || "Stories that grow creators & brands"}</span>
                </>
              )}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              {editMode ? (
                <InlineEditText
                  value={settings?.hero_description || "We craft content that resonates, engages, and drives real growth."}
                  onSave={(v) => updateSiteSettings({ hero_description: v })}
                  isAdmin={editMode}
                  className="text-xl md:text-2xl text-muted-foreground"
                />
              ) : (
                settings?.hero_description || "We craft content that resonates, engages, and drives real growth."
              )}
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/services">
                <Button variant="hero" size="lg" className="gap-2 text-base px-8 relative overflow-hidden group">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  Explore Services <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="gap-2 text-base px-8 border-primary/30 hover:border-primary/60 hover:shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
                  Work With Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-b border-border/50 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="text-center">
                <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <div className="text-4xl md:text-5xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Visionary - Founder Spotlight */}
      <section className="py-24 relative">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="text-center mb-12 space-y-4">
            <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">Leadership</p>
            <h2 className="text-4xl md:text-5xl font-bold">Meet the <span className="gradient-text">Visionary</span></h2>
          </AnimatedSection>
          <AnimatedSection className="max-w-4xl mx-auto">
            <Card3D className="group">
              <div className="glass rounded-2xl p-8 md:p-12 border border-primary/20 hover:shadow-[0_0_60px_hsl(var(--primary)/0.15)] transition-all duration-700">
                {founder ? (
                  <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="relative flex-shrink-0">
                      <InlineImageUpload
                        currentUrl={founder.photo_url}
                        onUploaded={(url) => updateTeamMember(founder.id, { photo_url: url })}
                        isAdmin={editMode}
                        folder="team"
                        overlayClassName="bottom-2 right-2"
                      >
                        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_50px_hsl(var(--primary)/0.3)]">
                          {founder.photo_url ? (
                            <img src={founder.photo_url} alt={founder.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-hero flex items-center justify-center">
                              <User className="w-16 h-16 text-primary-foreground/60" />
                            </div>
                          )}
                        </div>
                      </InlineImageUpload>
                      <div className="absolute -top-2 -right-2 glass rounded-full p-2.5 border border-primary/40 shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                        <Crown className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-center md:text-left space-y-3">
                      <div className="inline-block glass rounded-full px-4 py-1 text-xs font-semibold text-primary uppercase tracking-[0.15em] border border-primary/30">
                        Founder & CEO
                      </div>
                      <InlineEditText
                        value={founder.name}
                        onSave={(v) => updateTeamMember(founder.id, { name: v })}
                        isAdmin={editMode}
                        as="h3"
                        className="text-3xl md:text-4xl font-bold"
                      />
                      <InlineEditText
                        value={founder.role}
                        onSave={(v) => updateTeamMember(founder.id, { role: v })}
                        isAdmin={editMode}
                        as="p"
                        className="text-muted-foreground text-lg"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-6 py-4">
                    <div className="w-36 h-36 rounded-full bg-muted/20 border-2 border-dashed border-primary/20 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
                      <Crown className="w-12 h-12 text-primary/40" />
                    </div>
                    <div className="text-center space-y-2">
                      <div className="inline-block glass rounded-full px-4 py-1 text-xs font-semibold text-primary/40 uppercase tracking-[0.15em] border border-primary/10">
                        Founder & CEO
                      </div>
                      <h3 className="text-2xl font-bold text-muted-foreground/60">Your Name Here</h3>
                      <p className="text-sm text-muted-foreground/40">
                        {editMode ? "Go to Admin Panel → Team → Add member with 'Founder' toggled on" : "Coming soon"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card3D>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle" />
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">What We Do</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive content solutions tailored for creators and brands.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card3D className="group h-full">
                  <div className="glass rounded-xl overflow-hidden hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)] transition-all duration-500 h-full border border-border/50 hover:border-primary/30">
                    <div className="relative h-48 overflow-hidden">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                      <div className="absolute bottom-4 left-4 flex items-center gap-3">
                        <div className="glass rounded-lg p-2.5 border border-primary/20">
                          <service.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </Card3D>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-12">
            <Link to="/services">
              <Button variant="hero" size="lg" className="gap-2">
                View All Services <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Preview — Always visible */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">The <span className="gradient-text">Team</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {teamCards.map((member, i) => (
              <AnimatedSection key={member.id} delay={i * 0.1}>
                <Card3D className="group">
                  <div className="glass rounded-2xl p-6 text-center space-y-4 border border-border/50 hover:border-primary/30 transition-all duration-500">
                    <InlineImageUpload
                      currentUrl={member.photo_url}
                      onUploaded={(url) => updateTeamMember(member.id, { photo_url: url })}
                      isAdmin={editMode}
                      folder="team"
                      className="mx-auto w-20 h-20"
                      overlayClassName="bottom-0 right-0"
                      iconSize="sm"
                    >
                      <div className="w-20 h-20 rounded-full overflow-hidden border border-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.1)]">
                        {member.photo_url ? (
                          <img src={member.photo_url} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-hero flex items-center justify-center">
                            <User className="w-8 h-8 text-primary-foreground/60" />
                          </div>
                        )}
                      </div>
                    </InlineImageUpload>
                    <div>
                      <InlineEditText
                        value={member.name}
                        onSave={(v) => updateTeamMember(member.id, { name: v })}
                        isAdmin={editMode}
                        as="h3"
                        className="font-semibold"
                      />
                      <InlineEditText
                        value={member.role}
                        onSave={(v) => updateTeamMember(member.id, { role: v })}
                        isAdmin={editMode}
                        as="p"
                        className="text-xs text-muted-foreground"
                      />
                    </div>
                  </div>
                </Card3D>
              </AnimatedSection>
            ))}

            {/* Empty placeholder cards for admin */}
            {Array.from({ length: emptySlots }).map((_, i) => (
              <AnimatedSection key={`empty-${i}`} delay={(teamCards.length + i) * 0.1}>
                <Card3D>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addEmptyTeamMember}
                    className="w-full glass rounded-2xl p-6 text-center space-y-4 border-2 border-dashed border-primary/20 hover:border-primary/40 transition-all duration-500 cursor-pointer group"
                  >
                    <div className="w-20 h-20 rounded-full mx-auto bg-muted/20 border border-dashed border-primary/15 flex items-center justify-center group-hover:border-primary/30 transition-colors">
                      <Plus className="w-8 h-8 text-primary/30 group-hover:text-primary/60 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-muted-foreground/40">Add Member</h3>
                      <p className="text-xs text-muted-foreground/30">Click to add</p>
                    </div>
                  </motion.button>
                </Card3D>
              </AnimatedSection>
            ))}

            {/* If no team at all and not admin, show ghost placeholders */}
            {!editMode && teamCards.length === 0 && Array.from({ length: 3 }).map((_, i) => (
              <AnimatedSection key={`ghost-${i}`} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 text-center space-y-4 border border-border/30 opacity-30">
                  <div className="w-20 h-20 rounded-full mx-auto bg-muted/20 flex items-center justify-center">
                    <User className="w-8 h-8 text-muted-foreground/40" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground/50">Team Member</h3>
                    <p className="text-xs text-muted-foreground/30">Coming soon</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Client Marquee - Trusted By */}
      <section className="py-12 border-y border-border/30">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-8">
            <p className="text-sm text-muted-foreground uppercase tracking-[0.2em]">Trusted By</p>
          </AnimatedSection>
          <ClientMarquee />
        </div>
      </section>

      {/* Portfolio Preview */}
      {portfolioPreview.length > 0 && (
        <section className="py-24 relative overflow-hidden">
          <FloatingElements />
          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Featured <span className="gradient-text">Work</span></h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioPreview.map((project, i) => (
                <AnimatedSection key={project.id} delay={i * 0.1}>
                  <Card3D className="group">
                    <div className="glass rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500">
                      {project.image_url ? (
                        <div className="aspect-video overflow-hidden">
                          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                        </div>
                      ) : (
                        <div className="aspect-video bg-gradient-hero opacity-20" />
                      )}
                      <div className="p-5">
                        {project.category && <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.category}</span>}
                        <h3 className="text-lg font-bold mt-1">{project.title}</h3>
                      </div>
                    </div>
                  </Card3D>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection className="text-center mt-12">
              <Link to="/portfolio">
                <Button variant="outline" size="lg" className="gap-2 border-primary/30 hover:border-primary/60">
                  View Full Portfolio <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Insights Preview */}
      <>
        <section className="py-24 relative overflow-hidden">
          <FloatingElements />
          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary border border-primary/20">
                  <BookOpen className="w-4 h-4" /> Insights & Stories
                </div>
                <h2 className="text-4xl md:text-5xl font-bold">
                  Ideas that move <span className="gradient-text">brands forward</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-xl">
                  Practical perspectives on growth, production, and the stories people remember.
                </p>
              </div>
              <Link to="/blog" className="shrink-0">
                <Button variant="outline" className="gap-2 border-primary/30 hover:border-primary/60">
                  Explore all insights <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {isLoadingInsights && Array.from({ length: 3 }).map((_, index) => (
                <div key={`insight-skeleton-${index}`} className="glass rounded-2xl overflow-hidden border border-border/50 animate-pulse">
                  <div className="aspect-[16/10] bg-secondary/60" />
                  <div className="p-6 space-y-4">
                    <div className="h-3 w-24 rounded bg-secondary/70" />
                    <div className="h-6 w-4/5 rounded bg-secondary/70" />
                    <div className="h-4 w-full rounded bg-secondary/50" />
                    <div className="h-4 w-2/3 rounded bg-secondary/50" />
                  </div>
                </div>
              ))}

              {!isLoadingInsights && displayedInsights.map((post, index) => (
                <AnimatedSection key={post.id} delay={index * 0.1}>
                  <Card3D className="h-full group">
                    <article className="glass rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 h-full flex flex-col">
                      <InlineImageUpload
                        currentUrl={post.cover_image_url}
                        onUploaded={(url) => updateInsightPost(post.id, "cover_image_url", url)}
                        isAdmin={canEdit && !showingInsightPreviews}
                        bucket="media"
                        folder="blog"
                        className="aspect-[16/10] overflow-hidden"
                        overlayClassName="top-3 right-3"
                      >
                        {post.cover_image_url ? (
                          <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                        ) : (
                          <div className="w-full h-full bg-gradient-hero/20 bg-secondary flex items-center justify-center">
                            <BookOpen className="w-10 h-10 text-primary/50" />
                          </div>
                        )}
                      </InlineImageUpload>

                      <div className="p-6 flex flex-col flex-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                          {showingInsightPreviews ? "Featured insight" : "We Vibe Journal"}
                        </p>
                        <InlineEditText
                          value={post.title}
                          onSave={(value) => updateInsightPost(post.id, "title", value)}
                          isAdmin={canEdit && !showingInsightPreviews}
                          as="h3"
                          className="text-xl font-bold leading-snug"
                        />
                        {(post.excerpt || (canEdit && !showingInsightPreviews)) && (
                          <InlineEditText
                            value={post.excerpt || ""}
                            placeholder="Add a short summary"
                            onSave={(value) => updateInsightPost(post.id, "excerpt", value)}
                            isAdmin={canEdit && !showingInsightPreviews}
                            as="p"
                            className="text-sm text-muted-foreground mt-3 line-clamp-3"
                          />
                        )}
                        <div className="mt-auto pt-6">
                          {showingInsightPreviews ? (
                            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors">
                              Explore the journal <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          ) : (
                            <Link to={`/blog/${post.slug || post.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors">
                              Read article <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </Card3D>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </>

      {/* Testimonials - What People Say */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              What People{" "}
                <span className="gradient-text">Say</span>
            </h2>
            {isPlaceholderTestimonials && (
              <p className="text-xs text-muted-foreground/50 italic">Sample testimonials — add real reviews via the Admin Panel</p>
            )}
          </AnimatedSection>
          <div className="max-w-2xl mx-auto relative">
            <Card3D className="group">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className={`glass rounded-2xl p-8 md:p-12 text-center border border-border/50 relative ${isPlaceholderTestimonials ? "opacity-60" : ""}`}
              >
                <Quote className="w-8 h-8 text-primary/20 absolute top-6 left-6" />
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[currentTestimonial]?.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground mb-6 leading-relaxed italic">
                  "{testimonials[currentTestimonial]?.text}"
                </p>
                <div>
                  <p className="font-semibold text-foreground">{testimonials[currentTestimonial]?.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[currentTestimonial]?.role}</p>
                </div>
              </motion.div>
            </Card3D>
            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="glass rounded-full p-2 hover:bg-primary/10 transition-colors border border-border/50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === currentTestimonial ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
                />
              ))}
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="glass rounded-full p-2 hover:bg-primary/10 transition-colors border border-border/50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Create Something <span className="gradient-text">Amazing?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's bring your vision to life with content that truly vibes with your audience.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="gap-2 text-base px-10 relative overflow-hidden group">
                <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                Work With Us <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
