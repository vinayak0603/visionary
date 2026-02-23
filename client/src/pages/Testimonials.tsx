import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Users, Award, TrendingUp } from "lucide-react";

const reviews = [
  { name: "Priya Sharma", rating: 5, text: "Dr. Mehta performed my mother's cataract surgery. The whole process was so smooth and painless. Her vision is crystal clear now. We are truly grateful for such wonderful care and expertise.", treatment: "Cataract Surgery" },
  { name: "Rajesh Kulkarni", rating: 5, text: "Got my LASIK done here after 20 years of wearing glasses. Best decision of my life! The team was incredibly professional and Dr. Mehta explained everything so clearly beforehand.", treatment: "LASIK Surgery" },
  { name: "Anita Desai", rating: 5, text: "My child had a squint issue and Dr. Mehta handled it with such patience and care. The results are truly amazing. Highly recommend Visionary Health Hub for pediatric eye care.", treatment: "Pediatric Eye Care" },
  { name: "Suresh Patil", rating: 5, text: "I was diagnosed with glaucoma 3 years ago. Dr. Mehta's timely treatment and regular monitoring have preserved my vision completely. His dedication to his patients is remarkable.", treatment: "Glaucoma Treatment" },
  { name: "Meera Joshi", rating: 5, text: "The comprehensive eye checkup here was so thorough. They caught an early retinal issue I didn't even know about. The advanced equipment and caring staff make all the difference.", treatment: "Eye Examination" },
  { name: "Vikram Deshmukh", rating: 4, text: "Excellent experience with my cataract operation. The premium lens they used has given me better vision than I've had in decades. The entire clinic runs like clockwork.", treatment: "Cataract Surgery" },
  { name: "Sunita Agarwal", rating: 5, text: "I suffered from chronic dry eyes for years. After just 3 sessions of treatment at Visionary Health Hub, the improvement has been remarkable. Dr. Mehta's approach is truly holistic.", treatment: "Dry Eye Treatment" },
  { name: "Amit Nair", rating: 5, text: "Had diabetic retinopathy and was scared about losing my vision. Dr. Mehta's laser treatment saved my eyesight. He is not just a doctor, he's a lifesaver. Forever grateful!", treatment: "Retina Treatment" },
  { name: "Kavita Reddy", rating: 5, text: "Visionary Health Hub is the gold standard in eye care. Clean, modern facility, incredibly skilled doctor, and a warm, supportive team. My LASIK results exceeded all expectations.", treatment: "LASIK Surgery" },
  { name: "Deepak Pandey", rating: 5, text: "My father's age-related macular degeneration has been expertly managed here. The regular injections have stabilized his vision. We trust Dr. Mehta completely with our family's eye health.", treatment: "Retina Treatment" },
];

const Testimonials = () => {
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
              <span className="tracking-wider uppercase">Testimonials</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Trusted by <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Thousands</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                Discover real stories from patients whose lives have been transformed through our expert ophthalmic care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { icon: Award, value: "98%", label: "Success Rate" },
              { icon: Users, value: "10,000+", label: "Happy Patients" },
              { icon: TrendingUp, value: "4.8★", label: "Google Rating" },
            ].map((s, i) => (
              <div key={i}>
                <s.icon className="w-6 h-6 text-primary-foreground/70 mx-auto mb-2" />
                <p className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{s.value}</p>
                <p className="text-xs font-body text-primary-foreground/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((r, i) => (
              <Card key={i} className="border-0 shadow-md bg-background hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex">
                      {[...Array(r.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                      ))}
                      {[...Array(5 - r.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-border" />
                      ))}
                    </div>
                    <span className="text-xs font-body text-primary bg-steel-light px-2 py-0.5 rounded-full">{r.treatment}</span>
                  </div>
                  <p className="text-sm font-body text-foreground/80 leading-relaxed mb-4">"{r.text}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-body font-semibold text-sm">
                      {r.name.charAt(0)}
                    </div>
                    <span className="text-sm font-body font-medium text-navy">{r.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background text-center">
        <div className="container mx-auto max-w-xl">
          <h2 className="text-3xl font-heading font-bold text-navy mb-4">Experience the Visionary Health Hub Difference</h2>
          <p className="font-body text-muted-foreground mb-6">Join thousands of patients who trust us with their vision.</p>
          <Button asChild size="lg" className="rounded-full font-body px-8">
            <Link to="/appointment">Book Your Appointment <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
