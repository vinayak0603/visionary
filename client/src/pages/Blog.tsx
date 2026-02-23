import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    title: "Early Signs You May Need an Eye Checkup",
    excerpt: "Don't ignore subtle changes in your vision. From frequent headaches to difficulty reading — learn the 7 warning signs that mean it's time for a comprehensive eye examination.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80",
    date: "January 15, 2026",
    readTime: "5 min read",
  },
  {
    title: "Cataract vs LASIK — What's the Difference?",
    excerpt: "Both procedures improve vision, but they address very different problems. Understand the key differences, ideal candidates, and what to expect from each surgery.",
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80",
    date: "January 8, 2026",
    readTime: "7 min read",
  },
  {
    title: "How Screen Time Affects Your Vision",
    excerpt: "The average adult spends 7+ hours on screens daily. Discover how digital eye strain impacts your eyes and practical tips to protect your vision in the digital age.",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80",
    date: "December 28, 2025",
    readTime: "6 min read",
  },
];

const Blog = () => {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-navy min-h-[50vh] flex items-center">
        {/* Advanced Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0A192F]" />
          <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-primary-foreground/90 rounded-full px-4 py-1.5 text-xs font-body font-semibold mb-6 shadow-xl">
              <span className="tracking-wider uppercase">Blog</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Eye Health <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Insights</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                Expert articles and insights to help you understand your vision and protect your eye health for the future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <Card key={i} className="border-0 shadow-md bg-background group hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 text-xs font-body text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-navy text-lg mb-2 leading-tight">{post.title}</h3>
                  <p className="text-sm font-body text-foreground/70 leading-relaxed mb-4">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-body font-medium text-primary hover:underline cursor-pointer">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
