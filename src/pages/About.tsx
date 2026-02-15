import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Eye, Zap, Heart, Users, ArrowRight } from "lucide-react";

const team = [
  { name: "Creative Director", role: "Vision & Strategy" },
  { name: "Content Lead", role: "Growth & Content" },
  { name: "Production Head", role: "Video & Audio" },
  { name: "Marketing Lead", role: "Digital & Social" },
];

const reasons = [
  { icon: Zap, title: "Result-Driven", description: "Every piece of content is crafted to deliver measurable growth." },
  { icon: Heart, title: "Creator-First", description: "We understand creators because we are creators ourselves." },
  { icon: Users, title: "End-to-End", description: "From ideation to publishing, we handle the entire pipeline." },
  { icon: Target, title: "Data-Informed", description: "Our strategies are backed by analytics and industry insights." },
];

const About = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground">
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              We Help Creators <span className="gradient-text">Vibe & Grow</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We Vibe Media is a storytelling and digital growth agency helping creators and brands scale through content, podcasts, music videos, and events.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="glass rounded-2xl p-8 h-full space-y-4">
                <div className="glass rounded-lg p-3 w-fit">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower creators and brands with compelling stories and growth strategies that build lasting audiences and real impact in the digital world.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="glass rounded-2xl p-8 h-full space-y-4">
                <div className="glass rounded-lg p-3 w-fit">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the most trusted creative partner for emerging creators and brands, setting the standard for content-led growth across India and beyond.
                </p>
              </div>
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
                <div className="glass rounded-xl p-6 text-center space-y-4 hover:shadow-glow transition-all duration-500 h-full">
                  <div className="glass rounded-lg p-3 w-fit mx-auto">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Meet the <span className="gradient-text">Team</span></h2>
            <p className="text-muted-foreground">The creative minds behind the vibe.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 text-center space-y-4 group hover:shadow-glow transition-all duration-500">
                  <div className="w-24 h-24 rounded-full bg-gradient-hero mx-auto flex items-center justify-center text-3xl font-bold text-primary-foreground group-hover:scale-110 transition-transform">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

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
