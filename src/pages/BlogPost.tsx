import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { PageLayout } from "@/components/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";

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

  if (loading) return <PageLayout><div className="min-h-[60vh] flex items-center justify-center text-muted-foreground">Loading...</div></PageLayout>;
  if (!post) return <PageLayout><div className="min-h-[60vh] flex items-center justify-center"><div className="text-center space-y-4"><h1 className="text-2xl font-bold">Post not found</h1><Link to="/blog"><Button>Back to Blog</Button></Link></div></div></PageLayout>;

  return (
    <PageLayout>
      <article className="py-24 container mx-auto px-4 max-w-3xl">
        <AnimatedSection>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          {post.cover_image_url && (
            <img src={post.cover_image_url} alt={post.title} className="w-full rounded-2xl mb-8 aspect-video object-cover" />
          )}
          <p className="text-sm text-muted-foreground mb-4">{format(new Date(post.created_at), "MMMM d, yyyy")}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-8">{post.title}</h1>
          <div className="prose prose-invert prose-lg max-w-none whitespace-pre-wrap text-muted-foreground">
            {post.content}
          </div>
        </AnimatedSection>
      </article>
    </PageLayout>
  );
};

export default BlogPost;
