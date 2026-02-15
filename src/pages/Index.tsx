import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { PageLayout } from "@/components/PageLayout";
import { ContactForm } from "@/components/ContactForm";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Mic, Video, Camera, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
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

const testimonials = [
  { name: "Arjun Mehta", role: "Creator, 150K+ followers", text: "We Vibe Media took our content strategy to the next level. Went from 5K to 150K followers in 6 months!", rating: 5 },
  { name: "Priya Sharma", role: "Indie Artist", text: "The music video they produced was absolutely cinematic. Worth every penny!", rating: 5 },
  { name: "Rahul Verma", role: "Podcast Host", text: "From scripting to publishing, they handled everything flawlessly. Our podcast downloads tripled.", rating: 5 },
  { name: "Sneha Kapoor", role: "Event Organizer", text: "Their event coverage was incredible. The content they created drove massive engagement.", rating: 5 },
];

const stats = [
  { value: "100K+", label: "Followers Grown" },
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "24/7", label: "Creative Support" },
];

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="We Vibe Media creative studio" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground"
            >
              ✨ Storytelling & Digital Growth Agency
            </motion.div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1]">
              We Vibe Media —{" "}
              <span className="gradient-text">Stories that grow creators & brands</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              We craft content that resonates, engages, and drives real growth for creators and brands.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/services">
                <Button variant="hero" size="lg" className="gap-2 text-base px-8">
                  Explore Services <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="gap-2 text-base px-8">
                  Work With Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Storytelling Meets <span className="gradient-text">Digital Growth</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At We Vibe Media, we don't just create content – we craft stories that resonate, engage, and drive real growth.
              From helping creators build their audience to producing high-quality podcasts and music videos, we're your
              creative partner in the digital world.
            </p>
            <Link to="/about">
              <Button variant="outline" className="gap-2 mt-4">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">What We Do</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive content solutions tailored for creators and brands.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="group glass rounded-xl overflow-hidden hover:shadow-glow transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <div className="glass rounded-lg p-2.5">
                        <service.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">{service.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </div>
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

      {/* Portfolio Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Featured <span className="gradient-text">Work</span></h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">A glimpse at projects we're proud of.</p>
          </AnimatedSection>
          <AnimatedSection className="text-center">
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="gap-2">
                View Full Portfolio <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-subtle overflow-hidden">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">What People <span className="gradient-text">Say</span></h2>
          </AnimatedSection>
          <div className="max-w-2xl mx-auto relative">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl p-8 md:p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-foreground mb-6 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonials[currentTestimonial].name}</p>
                <p className="text-sm text-muted-foreground">{testimonials[currentTestimonial].role}</p>
              </div>
            </motion.div>
            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="glass rounded-full p-2 hover:bg-primary/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"}`}
                />
              ))}
              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="glass rounded-full p-2 hover:bg-primary/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:30px_30px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Create Something <span className="gradient-text">Amazing?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's bring your vision to life with content that truly vibes with your audience.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="gap-2 text-base px-10">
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
