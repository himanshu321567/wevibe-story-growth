import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Plus, Trash2, Eye, EyeOff, LogOut, ArrowLeft, Mail, MailOpen } from "lucide-react";
import { format } from "date-fns";

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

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
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/"><Button variant="outline" size="sm" className="gap-2"><ArrowLeft className="w-4 h-4" /> Site</Button></Link>
            <Button variant="outline" size="sm" onClick={signOut} className="gap-2"><LogOut className="w-4 h-4" /> Logout</Button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 container mx-auto px-4">
        <Tabs defaultValue="portfolio" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="blog">Blog</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio"><PortfolioTab /></TabsContent>
          <TabsContent value="blog"><BlogTab /></TabsContent>
          <TabsContent value="contacts"><ContactsTab /></TabsContent>
        </Tabs>
      </main>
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
            <div className="space-y-2"><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} /></div>
            <div className="space-y-2"><Label>Category</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Music Video" maxLength={100} /></div>
            <div className="space-y-2"><Label>Image URL</Label><Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." maxLength={500} /></div>
            <div className="space-y-2"><Label>Client Name</Label><Input value={clientName} onChange={(e) => setClientName(e.target.value)} maxLength={100} /></div>
          </div>
          <div className="space-y-2"><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} /></div>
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
            <div className="space-y-2"><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} /></div>
            <div className="space-y-2"><Label>Slug</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated" maxLength={200} /></div>
            <div className="space-y-2"><Label>Cover Image URL</Label><Input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} maxLength={500} /></div>
            <div className="space-y-2"><Label>Excerpt</Label><Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} maxLength={300} /></div>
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

// Contacts Tab
const ContactsTab = () => {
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

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Contact Submissions</h2>
      <div className="space-y-3">
        {submissions.map((s) => (
          <div key={s.id} className={`p-4 bg-card rounded-lg border border-border ${!s.is_read ? "border-l-4 border-l-primary" : ""}`}>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{s.name}</h3>
                  <span className="text-sm text-muted-foreground">({s.email})</span>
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
