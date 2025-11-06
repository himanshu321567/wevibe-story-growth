import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { TrendingUp, Mic, Video, Camera, Sparkles, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import podcastStudio from "@/assets/podcast-studio.jpg";
import musicVideo from "@/assets/music-video.jpg";
import eventsShoot from "@/assets/events-shoot.jpg";
import growthContent from "@/assets/growth-content.jpg";

const Index = () => {
  const services = [
    {
      title: "Growth-Led Content",
      description: "Strategic content planning that drives real results. We help creators grow from 0 to 100K+ followers.",
      features: [
        "Strategic content planning and execution",
        "0 to 100K+ follower growth strategies",
        "IP development (series, formats)",
        "College fest coverage & creator visibility campaigns"
      ],
      icon: TrendingUp,
      image: growthContent,
    },
    {
      title: "Podcast Production",
      description: "End-to-end podcast support that brings your voice to life with professional quality.",
      features: [
        "Scripting and creative direction",
        "Professional recording & editing",
        "Publishing and distribution",
        "Complete tech stack handling"
      ],
      icon: Mic,
      image: podcastStudio,
    },
    {
      title: "Music Videos",
      description: "High-quality shoots with cinematic visual storytelling that captures the perfect mood.",
      features: [
        "Cinematic shoots with pro equipment",
        "Mood-based creative direction",
        "Support for independent artists",
        "Strong visual storytelling focus"
      ],
      icon: Video,
      image: musicVideo,
    },
    {
      title: "Events & Shoots",
      description: "Coverage that sparks engagement and captures the energy of your events.",
      features: [
        "Creator and community event coverage",
        "College fest documentation",
        "Engagement-focused visual content",
        "Professional event photography"
      ],
      icon: Camera,
      image: eventsShoot,
    },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                We Vibe Media
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('about')} className="text-foreground hover:text-primary transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-foreground hover:text-primary transition-colors">
                Services
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">
                Contact
              </button>
            </div>
            <Button onClick={() => scrollToSection('contact')} variant="hero" size="lg">
              Let's Talk
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Creative Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Stories That <span className="bg-gradient-primary bg-clip-text text-transparent">Make You Vibe</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              We're a content agency focused on storytelling and digital growth for creators and brands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={() => scrollToSection('services')} variant="hero" size="lg" className="gap-2">
                Explore Services <ArrowRight className="w-4 h-4" />
              </Button>
              <Button onClick={() => scrollToSection('contact')} variant="outline" size="lg">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button onClick={() => scrollToSection('about')} className="text-muted-foreground hover:text-primary transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Storytelling Meets <span className="bg-gradient-primary bg-clip-text text-transparent">Digital Growth</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At We Vibe Media, we don't just create content – we craft stories that resonate, engage, and drive real growth. 
              From helping creators build their audience to producing high-quality podcasts and music videos, we're your 
              creative partner in the digital world.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">100K+</div>
                <div className="text-sm text-muted-foreground">Followers Grown</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-secondary">50+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-accent">24/7</div>
                <div className="text-sm text-muted-foreground">Creative Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">What We Do</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive content solutions tailored for creators and brands who want to make an impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Let's bring your vision to life with content that truly vibes with your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="outline" 
                size="lg"
                className="bg-background/20 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-background/30"
              >
                Start Your Project
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="bg-background/20 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-background/30"
              >
                Schedule a Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">We Vibe Media</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 We Vibe Media. Storytelling & Digital Growth Agency.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
