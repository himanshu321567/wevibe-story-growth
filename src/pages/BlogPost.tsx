import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { InlineEditText } from "@/components/InlineEditText";
import { InlineImageUpload } from "@/components/InlineImageUpload";
import { useAuth } from "@/contexts/AuthContext";
import { useEditMode } from "@/contexts/EditModeContext";

interface Post {
  id: string;
  title: string;
  content: string | null;
  cover_image_url: string | null;
  created_at: string;
}

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();
  const { editMode } = useEditMode();
  const canEdit = isAdmin && editMode;

  useEffect(() => {
    const fetchPost = async () => {
      let { data } = await supabase
        .from("blog_posts")
        .select("id, title, content, cover_image_url, created_at")
        .eq("slug", slug!)
        .eq("is_published", true)
        .maybeSingle();

      if (!data) {
        const result = await supabase
          .from("blog_posts")
          .select("id, title, content, cover_image_url, created_at")
          .eq("id", slug!)
          .eq("is_published", true)
          .maybeSingle();
        data = result.data;
      }

      setPost(data);
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  const updatePost = async (field: string, value: string) => {
    if (!post) return;
    await supabase.from("blog_posts").update({ [field]: value }).eq("id", post.id);
    setPost((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  if (loading) return <PageLayout><div className="min-h-[60vh] flex items-center justify-center text-muted-foreground">Loading...</div></PageLayout>;
  if (!post) return <PageLayout><div className="min-h-[60vh] flex items-center justify-center"><div className="text-center space-y-4"><h1 className="text-2xl font-bold">Post not found</h1><Link to="/blog"><Button>Back to Blog</Button></Link></div></div></PageLayout>;

  return (
    <PageLayout>
      <article className="py-24 container mx-auto px-4 max-w-3xl">
        <AnimatedSection>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <InlineImageUpload
            currentUrl={post.cover_image_url}
            onUploaded={async (url) => updatePost("cover_image_url", url)}
            isAdmin={canEdit}
            folder="blog"
            className="w-full rounded-2xl mb-8 overflow-hidden"
            overlayClassName="top-4 right-4"
          >
            {post.cover_image_url && (
              <img src={post.cover_image_url} alt={post.title} className="w-full aspect-video object-cover" />
            )}
          </InlineImageUpload>

          <p className="text-sm text-muted-foreground mb-4">{format(new Date(post.created_at), "MMMM d, yyyy")}</p>

          <InlineEditText
            value={post.title}
            onSave={async (v) => updatePost("title", v)}
            isAdmin={canEdit}
            as="h2"
            className="text-4xl md:text-5xl font-bold mb-8 text-foreground"
          />

          <div className="prose prose-invert prose-lg max-w-none text-muted-foreground leading-relaxed">
            {canEdit ? (
              <EditableContent
                content={post.content || ""}
                onSave={(v) => updatePost("content", v)}
              />
            ) : (
              (post.content || "").split("\n\n").map((paragraph, i) => (
                <p key={i} className="mb-6">{paragraph}</p>
              ))
            )}
          </div>
        </AnimatedSection>
      </article>
    </PageLayout>
  );
};

const EditableContent = ({ content, onSave }: { content: string; onSave: (v: string) => Promise<void> }) => {
  const [draft, setDraft] = useState(content);
  const [saving, setSaving] = useState(false);

  const handleBlur = async () => {
    if (draft !== content) {
      setSaving(true);
      await onSave(draft);
      setSaving(false);
    }
  };

  return (
    <textarea
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={handleBlur}
      disabled={saving}
      rows={20}
      className="w-full bg-secondary/50 border border-border rounded-xl p-4 text-muted-foreground text-base leading-relaxed focus:border-primary/60 focus:ring-2 focus:ring-primary/10 outline-none resize-y"
    />
  );
};

export default BlogPost;
