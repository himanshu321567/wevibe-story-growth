import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { InlineEditText } from "@/components/InlineEditText";
import { InlineImageUpload } from "@/components/InlineImageUpload";
import { useAuth } from "@/contexts/AuthContext";
import { useEditMode } from "@/contexts/EditModeContext";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  slug: string | null;
  created_at: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();
  const { editMode } = useEditMode();
  const canEdit = isAdmin && editMode;

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id, title, excerpt, cover_image_url, slug, created_at")
        .eq("is_published", true)
        .order("created_at", { ascending: false });
      setPosts(data || []);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const updatePost = async (id: string, field: string, value: string) => {
    await supabase.from("blog_posts").update({ [field]: value }).eq("id", id);
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  return (
    <PageLayout>
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16 space-y-6">
            <div className="inline-block glass rounded-full px-6 py-2 text-sm text-muted-foreground">
              Insights & Stories
            </div>
            <h1 className="text-5xl md:text-7xl font-bold">
              Our <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Insights, tips, and stories from our creative journey.
            </p>
          </AnimatedSection>

          {loading ? (
            <div className="text-center text-muted-foreground">Loading posts...</div>
          ) : posts.length === 0 ? (
            <div className="text-center text-muted-foreground py-20">
              <p className="text-xl">No blog posts yet. Stay tuned!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                <AnimatedSection key={post.id} delay={i * 0.1}>
                  <div className="glass rounded-2xl overflow-hidden group hover:shadow-glow transition-all duration-500 flex flex-col h-full">
                    <InlineImageUpload
                      currentUrl={post.cover_image_url}
                      onUploaded={async (url) => updatePost(post.id, "cover_image_url", url)}
                      isAdmin={canEdit}
                      folder="blog"
                      className="aspect-video overflow-hidden"
                      overlayClassName="top-3 right-3"
                    >
                      {post.cover_image_url ? (
                        <img
                          src={post.cover_image_url}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary flex items-center justify-center text-muted-foreground">
                          No image
                        </div>
                      )}
                    </InlineImageUpload>

                    <div className="p-6 space-y-3 flex flex-col flex-1">
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(post.created_at), "MMM d, yyyy")}
                      </p>

                      <InlineEditText
                        value={post.title}
                        onSave={async (v) => updatePost(post.id, "title", v)}
                        isAdmin={canEdit}
                        as="h3"
                        className="text-xl font-bold text-foreground"
                      />

                      {post.excerpt && (
                        <InlineEditText
                          value={post.excerpt}
                          onSave={async (v) => updatePost(post.id, "excerpt", v)}
                          isAdmin={canEdit}
                          as="p"
                          className="text-muted-foreground text-sm line-clamp-2"
                        />
                      )}

                      <div className="mt-auto pt-4">
                        <Link to={`/blog/${post.slug || post.id}`}>
                          <Button variant="ghost" className="group/btn text-primary hover:text-accent p-0 h-auto font-semibold">
                            Read More <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
