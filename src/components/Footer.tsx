import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Footer = () => {
  const { data: settings } = useSiteSettings();

  return (
    <footer className="border-t border-border/50 py-16 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {settings?.logo_url ? (
                <img src={settings.logo_url} alt="We Vibe Media" className="h-8 w-auto" />
              ) : (
                <Sparkles className="w-6 h-6 text-primary" />
              )}
              <span className="text-xl font-bold gradient-text">We Vibe Media</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Storytelling & Digital Growth Agency helping creators and brands scale.
            </p>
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
              <a href={settings?.instagram_url || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Instagram</a>
              <a href={settings?.youtube_url || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">YouTube</a>
              <a href={settings?.linkedin_url || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href={settings?.twitter_url || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Twitter</a>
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
