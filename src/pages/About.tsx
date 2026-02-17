import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card3D } from "@/components/Card3D";
import { FloatingElements } from "@/components/FloatingElements";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Zap, Heart, Users, ArrowRight, Crown } from "lucide-react";
import { useTeam } from "@/hooks/use-team";
import { useSiteSettings } from "@/hooks/use-site-settings";

const reasons = [
  { icon: Zap, title: "Result-Driven", description: "Every piece of content is crafted to deliver measurable growth." },
  { icon: Heart, title: "Creator-First", description: "We understand creators because we are creators ourselves." },
  { icon: Users, title: "End-to-End", description: "From ideation to publishing, we handle the entire pipeline." },
  { icon: Target, title: "Data-Informed", description: "Our strategies are backed by analytics and industry insights." },
];

const About = () => {
  const { data: team } = useTeam();
  const { data: settings } = useSiteSettings();
  const founder = team?.find((m) => m.is_founder);
  const staff = team?.filter((m) => !m.is_founder) || [];

  return (
    <PageLayout>
      {/* Hero */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground border border-primary/20">
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              We Help Creators <span className="gradient-text">Vibe & Grow</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {settings?.about_text || "We Vibe Media is a storytelling and digital growth agency helping creators and brands scale through content, podcasts, music videos, and events."}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Founder */}
      {founder && (
        <section className="py-24 relative">
          <div className="container mx-auto px-4">
            <AnimatedSection className="max-w-3xl mx-auto">
              <Card3D className="group">
                <div className="glass rounded-2xl p-10 border border-primary/20 flex flex-col md:flex-row items-center gap-10 hover:shadow-[0_0_50px_hsl(var(--primary)/0.15)] transition-all duration-500">
                  <div className="relative flex-shrink-0">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_40px_hsl(var(--primary)/0.3)]">
                      {founder.photo_url ? (
                        <img src={founder.photo_url} alt={founder.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-hero flex items-center justify-center text-5xl font-bold text-primary-foreground">
                          {founder.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="absolute -top-2 -right-2 glass rounded-full p-2 border border-primary/40">
                      <Crown className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="text-center md:text-left space-y-2">
                    <div className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">Founder & Creative Director</div>
                    <h3 className="text-3xl font-bold">{founder.name}</h3>
                    <p className="text-muted-foreground text-lg">{founder.role}</p>
                  </div>
                </div>
              </Card3D>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Mission & Vision */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <AnimatedSection>
              <Card3D className="group h-full">
                <div className="glass rounded-2xl p-8 h-full space-y-4 border border-border/50 hover:border-primary/30 transition-all duration-500">
                  <div className="glass rounded-lg p-3 w-fit border border-primary/20">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower creators and brands with compelling stories and growth strategies that build lasting audiences and real impact in the digital world.
                  </p>
                </div>
              </Card3D>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <Card3D className="group h-full">
                <div className="glass rounded-2xl p-8 h-full space-y-4 border border-border/50 hover:border-secondary/30 transition-all duration-500">
                  <div className="glass rounded-lg p-3 w-fit border border-secondary/20">
                    <Eye className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the most trusted creative partner for emerging creators and brands, setting the standard for content-led growth across India and beyond.
                  </p>
                </div>
              </Card3D>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Why <span className="gradient-text">Choose Us</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {reasons.map((reason, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <Card3D className="group h-full">
                  <div className="glass rounded-xl p-6 text-center space-y-4 border border-border/50 hover:border-primary/30 hover:shadow-[0_0_25px_hsl(var(--primary)/0.1)] transition-all duration-500 h-full">
                    <div className="glass rounded-lg p-3 w-fit mx-auto border border-primary/20">
                      <reason.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </Card3D>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {staff.length > 0 && (
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-subtle" />
          <FloatingElements />
          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Meet the <span className="gradient-text">Team</span></h2>
              <p className="text-muted-foreground">The creative minds behind the vibe.</p>
            </AnimatedSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {staff.map((member, i) => (
                <AnimatedSection key={member.id} delay={i * 0.1}>
                  <Card3D className="group">
                    <div className="glass rounded-2xl p-6 text-center space-y-4 border border-border/50 hover:border-primary/30 transition-all duration-500">
                      <div className="w-24 h-24 rounded-full mx-auto overflow-hidden border border-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.15)] group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-shadow">
                        {member.photo_url ? (
                          <img src={member.photo_url} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-hero flex items-center justify-center text-3xl font-bold text-primary-foreground group-hover:scale-110 transition-transform">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                  </Card3D>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Want to work with us?</h2>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="gap-2">
                Get in Touch <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
