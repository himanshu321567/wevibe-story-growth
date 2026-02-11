import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowLeft } from "lucide-react";
import { format } from "date-fns";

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

  useEffect(() => {
    const fetchPost = async () => {
      // Try slug first, then id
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

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center"><div className="text-center space-y-4"><h1 className="text-2xl font-bold">Post not found</h1><Link to="/blog"><Button>Back to Blog</Button></Link></div></div>;

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">We Vibe Media</span>
          </Link>
          <Link to="/blog"><Button variant="outline" size="sm" className="gap-2"><ArrowLeft className="w-4 h-4" /> Blog</Button></Link>
        </div>
      </nav>

      <article className="pt-24 pb-16 container mx-auto px-4 max-w-3xl">
        {post.cover_image_url && (
          <img src={post.cover_image_url} alt={post.title} className="w-full rounded-xl mb-8 aspect-video object-cover" />
        )}
        <p className="text-sm text-muted-foreground mb-2">{format(new Date(post.created_at), "MMMM d, yyyy")}</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-8">{post.title}</h1>
        <div className="prose prose-lg max-w-none text-foreground whitespace-pre-wrap">
          {post.content}
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
