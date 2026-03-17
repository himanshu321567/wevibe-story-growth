import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card3D } from "@/components/Card3D";
import { FloatingElements } from "@/components/FloatingElements";
import { ContactForm } from "@/components/ContactForm";
import { MapPin, Mail, Phone } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

const Contact = () => {
  const { data: settings } = useSiteSettings();

  return (
    <PageLayout>
      <section className="py-24 md:py-32 relative overflow-hidden">
        <FloatingElements />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-6 mb-20">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground border border-primary/20">
              Get in Touch
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Let's <span className="gradient-text">Work Together</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind? Drop us a message and we'll get back to you soon.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
            <div className="lg:col-span-3">
              <AnimatedSection>
                <Card3D className="group">
                  <div className="glass rounded-2xl p-8 border border-border/50 hover:border-primary/20 transition-all duration-500">
                    <ContactForm />
                  </div>
                </Card3D>
              </AnimatedSection>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection delay={0.1}>
                <Card3D className="group">
                  <div className="glass rounded-2xl p-6 space-y-4 border border-border/50 hover:border-primary/20 transition-all duration-500">
                    <div className="glass rounded-lg p-3 w-fit border border-primary/20">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-sm text-muted-foreground">{settings?.email || "hello@wevibemedia.com"}</p>
                  </div>
                </Card3D>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <Card3D className="group">
                  <div className="glass rounded-2xl p-6 space-y-4 border border-border/50 hover:border-primary/20 transition-all duration-500">
                    <div className="glass rounded-lg p-3 w-fit border border-primary/20">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">Call Us</h3>
                    <p className="text-sm text-muted-foreground">{settings?.phone || "+91 9780238161"}</p>
                  </div>
                </Card3D>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <Card3D className="group">
                  <div className="glass rounded-2xl p-6 space-y-4 border border-border/50 hover:border-primary/20 transition-all duration-500">
                    <div className="glass rounded-lg p-3 w-fit border border-primary/20">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-sm text-muted-foreground">{settings?.location || "Chandigarh, India"}</p>
                  </div>
                </Card3D>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
