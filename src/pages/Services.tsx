import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card3D } from "@/components/Card3D";
import { FloatingElements } from "@/components/FloatingElements";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { TrendingUp, Mic, Video, Camera, ArrowRight, CheckCircle2 } from "lucide-react";
import growthContent from "@/assets/growth-content.jpg";
import podcastStudio from "@/assets/podcast-studio.jpg";
import musicVideo from "@/assets/music-video.jpg";
import eventsShoot from "@/assets/events-shoot.jpg";

const services = [
  {
    title: "Growth-Led Content",
    description: "Strategic content planning & execution that drives real results. We help creators grow from 0 to 100K+ followers.",
    icon: TrendingUp,
    image: growthContent,
    features: ["Strategic content planning & execution", "Creator growth from 0 to 100K+", "IP & series development", "College fest & visibility campaigns"],
  },
  {
    title: "Podcast Production",
    description: "End-to-end podcast support that brings your voice to life with professional quality.",
    icon: Mic,
    image: podcastStudio,
    features: ["Scripting and creative direction", "Professional recording & editing", "Publishing and distribution", "Complete tech setup & handling"],
  },
  {
    title: "Music Videos",
    description: "High-quality cinematic shoots with mood-based visual storytelling that captures the perfect vibe.",
    icon: Video,
    image: musicVideo,
    features: ["Cinematic shoots with pro equipment", "Mood-based creative direction", "Support for independent artists", "Strong visual storytelling focus"],
  },
  {
    title: "Events & Shoots",
    description: "Coverage that sparks engagement and captures the energy of your events.",
    icon: Camera,
    image: eventsShoot,
    features: ["Creator & community event coverage", "College fest documentation", "Engagement-focused visual content", "Professional event photography"],
  },
];

const Services = () => {
  return (
    <PageLayout>
      <section className="py-24 md:py-32 relative overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-6 mb-20">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground border border-primary/20">
              What We Offer
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive content solutions tailored for creators and brands who want to make an impact.
            </p>
          </AnimatedSection>

          <div className="space-y-20">
            {services.map((service, i) => (
              <AnimatedSection key={i}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Card3D className="group">
                      <div className="glass rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500">
                        <div className="relative h-72 md:h-96 overflow-hidden">
                          <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                        </div>
                      </div>
                    </Card3D>
                  </div>
                  <div className={`space-y-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="glass rounded-lg p-3 w-fit border border-primary/20">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold">{service.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-subtle" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <AnimatedSection className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to <span className="gradient-text">get started?</span>
            </h2>
            <p className="text-muted-foreground text-lg">Let's discuss your project and create something amazing.</p>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="gap-2">
                Work With Us <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Services;
