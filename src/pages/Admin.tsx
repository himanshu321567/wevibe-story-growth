import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Plus, Trash2, Eye, EyeOff, LogOut, ArrowLeft, Mail, MailOpen, Settings, Users, Briefcase, BookOpen, MessageSquare, Image, Palette, Star } from "lucide-react";
import { format } from "date-fns";

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/auth");
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold gradient-text">Admin CMS</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/"><Button variant="outline" size="sm" className="gap-2"><ArrowLeft className="w-4 h-4" /> Site</Button></Link>
            <Button variant="outline" size="sm" onClick={signOut} className="gap-2"><LogOut className="w-4 h-4" /> Logout</Button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 container mx-auto px-4">
        <Tabs defaultValue="branding" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8">
            <TabsTrigger value="branding" className="gap-1"><Palette className="w-3 h-3" /> Branding</TabsTrigger>
            <TabsTrigger value="settings" className="gap-1"><Settings className="w-3 h-3" /> Settings</TabsTrigger>
            <TabsTrigger value="team" className="gap-1"><Users className="w-3 h-3" /> Team</TabsTrigger>
            <TabsTrigger value="portfolio" className="gap-1"><Briefcase className="w-3 h-3" /> Portfolio</TabsTrigger>
            <TabsTrigger value="clients" className="gap-1"><Image className="w-3 h-3" /> Clients</TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-1"><Star className="w-3 h-3" /> Reviews</TabsTrigger>
            <TabsTrigger value="blog" className="gap-1"><BookOpen className="w-3 h-3" /> Blog</TabsTrigger>
            <TabsTrigger value="inbox" className="gap-1"><MessageSquare className="w-3 h-3" /> Inbox</TabsTrigger>
          </TabsList>

          <TabsContent value="branding"><BrandingTab /></TabsContent>
          <TabsContent value="settings"><SiteSettingsTab /></TabsContent>
          <TabsContent value="team"><TeamTab /></TabsContent>
          <TabsContent value="portfolio"><PortfolioTab /></TabsContent>
          <TabsContent value="clients"><ClientsTab /></TabsContent>
          <TabsContent value="testimonials"><TestimonialsTab /></TabsContent>
          <TabsContent value="blog"><BlogTab /></TabsContent>
          <TabsContent value="inbox"><InboxTab /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

// Branding Tab
const BrandingTab = () => {
  const [settings, setSettings] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.from("site_settings").select("*").limit(1).maybeSingle().then(({ data }) => {
      if (data) setSettings(data);
    });
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    const { error } = await supabase.from("site_settings").update({
      logo_url: settings.logo_url,
      favicon_url: settings.favicon_url,
    }).eq("id", settings.id);
    setSaving(false);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Branding saved!" });
  };

  if (!settings) return <p className="text-muted-foreground">Loading...</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <h2 className="text-2xl font-bold">Branding</h2>
      <div className="bg-card p-6 rounded-xl border border-border space-y-6">
        <div className="space-y-2">
          <Label>Logo URL</Label>
          <Input value={settings.logo_url || ""} onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })} placeholder="https://your-logo.png" />
          {settings.logo_url && (
            <div className="mt-3 p-4 glass rounded-lg border border-border/50 inline-block">
              <img src={settings.logo_url} alt="Logo preview" className="h-12 w-auto" />
            </div>
          )}
          <p className="text-xs text-muted-foreground">This logo will appear in the Navbar and Footer. Use a transparent PNG for best results.</p>
        </div>
        <div className="space-y-2">
          <Label>Favicon URL</Label>
          <Input value={settings.favicon_url || ""} onChange={(e) => setSettings({ ...settings, favicon_url: e.target.value })} placeholder="https://your-favicon.ico" />
          <p className="text-xs text-muted-foreground">The small icon shown in the browser tab. Use a 32x32 or 64x64 ICO/PNG.</p>
        </div>
      </div>
      <Button onClick={handleSave} disabled={saving} variant="hero">{saving ? "Saving..." : "Save Branding"}</Button>
    </div>
  );
};

// Site Settings Tab
const SiteSettingsTab = () => {
  const [settings, setSettings] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.from("site_settings").select("*").limit(1).maybeSingle().then(({ data }) => {
      if (data) setSettings(data);
    });
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    const { error } = await supabase.from("site_settings").update({
      hero_title: settings.hero_title, hero_subtitle: settings.hero_subtitle,
      hero_description: settings.hero_description, about_text: settings.about_text,
      email: settings.email, phone: settings.phone, location: settings.location,
      instagram_url: settings.instagram_url, youtube_url: settings.youtube_url,
      linkedin_url: settings.linkedin_url, twitter_url: settings.twitter_url,
    }).eq("id", settings.id);
    setSaving(false);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Settings saved!" });
  };

  if (!settings) return <p className="text-muted-foreground">Loading...</p>;

  const Field = ({ label, field, type = "text", multiline = false }: { label: string; field: string; type?: string; multiline?: boolean }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      {multiline ? (
        <Textarea value={settings[field] || ""} onChange={(e) => setSettings({ ...settings, [field]: e.target.value })} rows={3} />
      ) : (
        <Input type={type} value={settings[field] || ""} onChange={(e) => setSettings({ ...settings, [field]: e.target.value })} />
      )}
    </div>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <h2 className="text-2xl font-bold">Site Settings</h2>
      <div className="bg-card p-6 rounded-xl border border-border space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Hero Section</h3>
        <Field label="Hero Title" field="hero_title" />
        <Field label="Hero Subtitle" field="hero_subtitle" />
        <Field label="Hero Description" field="hero_description" multiline />
        <Field label="About Text" field="about_text" multiline />
      </div>
      <div className="bg-card p-6 rounded-xl border border-border space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Contact Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Email" field="email" type="email" />
          <Field label="Phone" field="phone" />
          <Field label="Location" field="location" />
        </div>
      </div>
      <div className="bg-card p-6 rounded-xl border border-border space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Social Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Instagram" field="instagram_url" />
          <Field label="YouTube" field="youtube_url" />
          <Field label="LinkedIn" field="linkedin_url" />
          <Field label="Twitter" field="twitter_url" />
        </div>
      </div>
      <Button onClick={handleSave} disabled={saving} variant="hero">{saving ? "Saving..." : "Save Settings"}</Button>
    </div>
  );
};

// Team Tab
const TeamTab = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isFounder, setIsFounder] = useState(false);
  const [order, setOrder] = useState(0);
  const { toast } = useToast();

  const fetch = async () => {
    const { data } = await supabase.from("team_members").select("*").order("display_order");
    setMembers(data || []);
  };

  useEffect(() => { fetch(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("team_members").insert({
      name: name.trim(), role: role.trim(), photo_url: photoUrl.trim() || null,
      is_founder: isFounder, display_order: order,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Team member added!" });
    setName(""); setRole(""); setPhotoUrl(""); setIsFounder(false); setOrder(0);
    setShowForm(false);
    fetch();
  };

  const togglePublish = async (id: string, published: boolean) => {
    await supabase.from("team_members").update({ is_published: !published }).eq("id", id);
    fetch();
  };

  const deleteMember = async (id: string) => {
    await supabase.from("team_members").delete().eq("id", id);
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Team Management</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2"><Plus className="w-4 h-4" /> Add Member</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-card p-6 rounded-xl border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Role</Label><Input value={role} onChange={(e) => setRole(e.target.value)} required placeholder="e.g. Creative Director" /></div>
            <div className="space-y-2"><Label>Photo URL</Label><Input value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder="https://..." /></div>
            <div className="space-y-2"><Label>Display Order</Label><Input type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} /></div>
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={isFounder} onCheckedChange={setIsFounder} />
            <Label>Is Founder (highlighted on Home & About pages)</Label>
          </div>
          <Button type="submit">Save Member</Button>
        </form>
      )}

      <div className="space-y-3">
        {members.map((m) => (
          <div key={m.id} className={`flex items-center justify-between p-4 bg-card rounded-lg border ${m.is_founder ? "border-primary/40" : "border-border"}`}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                {m.photo_url ? <img src={m.photo_url} alt={m.name} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-hero flex items-center justify-center font-bold text-primary-foreground">{m.name.charAt(0)}</div>}
              </div>
              <div>
                <h3 className="font-semibold">{m.name} {m.is_founder && <span className="text-xs text-primary ml-2">★ Founder</span>}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => togglePublish(m.id, m.is_published)}>
                {m.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deleteMember(m.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {members.length === 0 && <p className="text-muted-foreground text-center py-8">No team members yet. Add yourself as Founder!</p>}
      </div>
    </div>
  );
};

// Testimonials Tab
const TestimonialsTab = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [order, setOrder] = useState(0);
  const { toast } = useToast();

  const fetchTestimonials = async () => {
    const { data } = await supabase.from("testimonials").select("*").order("display_order");
    setTestimonials(data || []);
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("testimonials").insert({
      name: name.trim(), role: role.trim(), text: text.trim(),
      rating, display_order: order,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Testimonial added!" });
    setName(""); setRole(""); setText(""); setRating(5); setOrder(0);
    setShowForm(false);
    fetchTestimonials();
  };

  const togglePublish = async (id: string, published: boolean) => {
    await supabase.from("testimonials").update({ is_published: !published }).eq("id", id);
    fetchTestimonials();
  };

  const deleteTestimonial = async (id: string) => {
    await supabase.from("testimonials").delete().eq("id", id);
    fetchTestimonials();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Testimonials / Reviews</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2"><Plus className="w-4 h-4" /> Add Review</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-card p-6 rounded-xl border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2"><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Role / Title</Label><Input value={role} onChange={(e) => setRole(e.target.value)} required placeholder="e.g. Content Creator" /></div>
            <div className="space-y-2"><Label>Rating (1-5)</Label><Input type="number" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} /></div>
          </div>
          <div className="space-y-2"><Label>Testimonial Text</Label><Textarea value={text} onChange={(e) => setText(e.target.value)} required rows={3} /></div>
          <div className="space-y-2"><Label>Display Order</Label><Input type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} className="w-32" /></div>
          <Button type="submit">Save Testimonial</Button>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{t.name}</h3>
                <span className="text-sm text-muted-foreground">• {t.role}</span>
                <span className="text-primary text-sm">{"★".repeat(t.rating)}</span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1">"{t.text}"</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => togglePublish(t.id, t.is_published)}>
                {t.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deleteTestimonial(t.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && <p className="text-muted-foreground text-center py-8">No testimonials yet. Placeholders will show on the site until you add real reviews.</p>}
      </div>
    </div>
  );
};

// Portfolio Tab
const PortfolioTab = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [clientName, setClientName] = useState("");
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchProjects = async () => {
    const { data } = await supabase.from("portfolio_projects").select("*").order("created_at", { ascending: false });
    setProjects(data || []);
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("portfolio_projects").insert({
      title: title.trim(), description: description.trim(), category: category.trim(),
      image_url: imageUrl.trim() || null, client_name: clientName.trim() || null, created_by: user?.id,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Project added!" });
    setTitle(""); setDescription(""); setCategory(""); setImageUrl(""); setClientName("");
    setShowForm(false);
    fetchProjects();
  };

  const togglePublish = async (id: string, published: boolean) => {
    await supabase.from("portfolio_projects").update({ is_published: !published }).eq("id", id);
    fetchProjects();
  };

  const deleteProject = async (id: string) => {
    await supabase.from("portfolio_projects").delete().eq("id", id);
    fetchProjects();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Portfolio Projects</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2"><Plus className="w-4 h-4" /> Add Project</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-card p-6 rounded-xl border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Category</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Content / Podcasts / Music / Events" /></div>
            <div className="space-y-2"><Label>Image URL</Label><Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." /></div>
            <div className="space-y-2"><Label>Client Name</Label><Input value={clientName} onChange={(e) => setClientName(e.target.value)} /></div>
          </div>
          <div className="space-y-2"><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} /></div>
          <Button type="submit">Save Project</Button>
        </form>
      )}

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
            <div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.category} {p.client_name && `• ${p.client_name}`}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => togglePublish(p.id, p.is_published)}>
                {p.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deleteProject(p.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-muted-foreground text-center py-8">No projects yet.</p>}
      </div>
    </div>
  );
};

// Clients Tab
const ClientsTab = () => {
  const [clients, setClients] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [order, setOrder] = useState(0);
  const { toast } = useToast();

  const fetchClients = async () => {
    const { data } = await supabase.from("clients").select("*").order("display_order");
    setClients(data || []);
  };

  useEffect(() => { fetchClients(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("clients").insert({
      name: name.trim(), logo_url: logoUrl.trim() || null, display_order: order,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Client added!" });
    setName(""); setLogoUrl(""); setOrder(0);
    setShowForm(false);
    fetchClients();
  };

  const togglePublish = async (id: string, published: boolean) => {
    await supabase.from("clients").update({ is_published: !published }).eq("id", id);
    fetchClients();
  };

  const deleteClient = async (id: string) => {
    await supabase.from("clients").delete().eq("id", id);
    fetchClients();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Clients</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2"><Plus className="w-4 h-4" /> Add Client</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-card p-6 rounded-xl border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2"><Label>Client Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Logo URL</Label><Input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} placeholder="https://..." /></div>
            <div className="space-y-2"><Label>Display Order</Label><Input type="number" value={order} onChange={(e) => setOrder(Number(e.target.value))} /></div>
          </div>
          <Button type="submit">Save Client</Button>
        </form>
      )}

      <div className="space-y-3">
        {clients.map((c) => (
          <div key={c.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
            <div className="flex items-center gap-4">
              {c.logo_url && <img src={c.logo_url} alt={c.name} className="h-8 w-auto" />}
              <h3 className="font-semibold">{c.name}</h3>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => togglePublish(c.id, c.is_published)}>
                {c.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deleteClient(c.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {clients.length === 0 && <p className="text-muted-foreground text-center py-8">No clients yet.</p>}
      </div>
    </div>
  );
};

// Blog Tab
const BlogTab = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [slug, setSlug] = useState("");
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchPosts = async () => {
    const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
    setPosts(data || []);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const generatedSlug = slug.trim() || title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const { error } = await supabase.from("blog_posts").insert({
      title: title.trim(), content: content.trim(), excerpt: excerpt.trim() || null,
      cover_image_url: coverUrl.trim() || null, slug: generatedSlug, created_by: user?.id,
    });
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Post created!" });
    setTitle(""); setContent(""); setExcerpt(""); setCoverUrl(""); setSlug("");
    setShowForm(false);
    fetchPosts();
  };

  const togglePublish = async (id: string, published: boolean) => {
    await supabase.from("blog_posts").update({ is_published: !published }).eq("id", id);
    fetchPosts();
  };

  const deletePost = async (id: string) => {
    await supabase.from("blog_posts").delete().eq("id", id);
    fetchPosts();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Blog Posts</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2"><Plus className="w-4 h-4" /> New Post</Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-card p-6 rounded-xl border border-border space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
            <div className="space-y-2"><Label>Slug</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated" /></div>
            <div className="space-y-2"><Label>Cover Image URL</Label><Input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} /></div>
            <div className="space-y-2"><Label>Excerpt</Label><Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} /></div>
          </div>
          <div className="space-y-2"><Label>Content</Label><Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={10} /></div>
          <Button type="submit">Save Post</Button>
        </form>
      )}

      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border">
            <div>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{format(new Date(p.created_at), "MMM d, yyyy")} • {p.is_published ? "Published" : "Draft"}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => togglePublish(p.id, p.is_published)}>
                {p.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deletePost(p.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {posts.length === 0 && <p className="text-muted-foreground text-center py-8">No posts yet.</p>}
      </div>
    </div>
  );
};

// Inbox Tab
const InboxTab = () => {
  const [submissions, setSubmissions] = useState<any[]>([]);

  const fetchSubmissions = async () => {
    const { data } = await supabase.from("contact_submissions").select("*").order("created_at", { ascending: false });
    setSubmissions(data || []);
  };

  useEffect(() => { fetchSubmissions(); }, []);

  const toggleRead = async (id: string, isRead: boolean) => {
    await supabase.from("contact_submissions").update({ is_read: !isRead }).eq("id", id);
    fetchSubmissions();
  };

  const deleteSubmission = async (id: string) => {
    await supabase.from("contact_submissions").delete().eq("id", id);
    fetchSubmissions();
  };

  const unreadCount = submissions.filter((s) => !s.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold">Inbox</h2>
        {unreadCount > 0 && (
          <span className="bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">{unreadCount} new</span>
        )}
      </div>
      <div className="space-y-3">
        {submissions.map((s) => (
          <div key={s.id} className={`p-4 bg-card rounded-lg border border-border ${!s.is_read ? "border-l-4 border-l-primary" : ""}`}>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{s.name}</h3>
                  <span className="text-sm text-muted-foreground">({s.email})</span>
                  {s.phone && <span className="text-sm text-muted-foreground">• {s.phone}</span>}
                </div>
                <p className="text-sm text-foreground">{s.message}</p>
                <p className="text-xs text-muted-foreground">{format(new Date(s.created_at), "MMM d, yyyy 'at' h:mm a")}</p>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" onClick={() => toggleRead(s.id, s.is_read)}>
                  {s.is_read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => deleteSubmission(s.id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          </div>
        ))}
        {submissions.length === 0 && <p className="text-muted-foreground text-center py-8">No submissions yet.</p>}
      </div>
    </div>
  );
};

export default Admin;
