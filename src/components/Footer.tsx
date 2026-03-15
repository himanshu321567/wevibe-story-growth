import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Footer = () => {
  const { data: settings } = useSiteSettings();

  const socialLinks = [
    { icon: Facebook, url: (settings as any)?.facebook_url || "#", label: "Facebook" },
    { icon: Twitter, url: settings?.twitter_url || "#", label: "Twitter / X" },
    { icon: Instagram, url: settings?.instagram_url || "#", label: "Instagram" },
    { icon: Linkedin, url: settings?.linkedin_url || "#", label: "LinkedIn" },
  ];

  return (
    <footer className="border-t border-border/50 py-16 bg-card/50 backdrop-blur-sm relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {settings?.logo_url ? (
                <img src={settings.logo_url} alt="We Vibe Media" className="h-8 w-auto" />
              ) : (
                <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-primary">
                  W
                </div>
              )}
              <span className="text-xl font-bold text-foreground">We Vibe Media</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Storytelling & Digital Growth Agency helping creators and brands scale.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary/50 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Pages</h4>
            <div className="flex flex-col gap-2">
              {["About", "Services", "Portfolio", "Blog", "Contact"].map((page) => (
                <Link key={page} to={`/${page.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {page}
                </Link>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Services</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Growth-Led Content</span>
              <span>Podcast Production</span>
              <span>Music Videos</span>
              <span>Events & Shoots</span>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {socialLinks.map(({ url, label }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  {label}
                </a>
              ))}
              <a href={`mailto:${settings?.email || "hello@wevibemedia.com"}`} className="hover:text-primary transition-colors">
                {settings?.email || "hello@wevibemedia.com"}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border/50 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 We Vibe Media. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
