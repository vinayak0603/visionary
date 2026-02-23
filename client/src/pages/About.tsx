import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Award, BookOpen, GraduationCap, Heart, Star, Clock, Users, CheckCircle2, ArrowRight, Quote } from "lucide-react";

const credentials = [
  { year: "2005", title: "MBBS", institution: "All India Institute of Medical Sciences (AIIMS), New Delhi", icon: GraduationCap },
  { year: "2008", title: "MS (Ophthalmology)", institution: "AIIMS, New Delhi — Gold Medalist", icon: BookOpen },
  { year: "2010", title: "Fellowship in Vitreoretinal Surgery", institution: "LV Prasad Eye Institute, Hyderabad", icon: Award },
  { year: "2011", title: "Fellowship in Cornea & Refractive Surgery", institution: "Moorfields Eye Hospital, London", icon: Award },
  { year: "2012", title: "Advanced LASIK Certification", institution: "American Academy of Ophthalmology", icon: CheckCircle2 },
];

const awards = [
  "Best Young Ophthalmologist Award — Maharashtra Medical Council (2015)",
  "Excellence in Cataract Surgery — Indian Ophthalmology Society (2018)",
  "Outstanding Patient Care Award — National Health Foundation (2020)",
  "Pioneer in Refractive Surgery — Vision India Summit (2022)",
];

const stats = [
  { value: "15+", label: "Years of Practice" },
  { value: "10,000+", label: "Surgeries Performed" },
  { value: "98%", label: "Success Rate" },
  { value: "250+", label: "5-Star Reviews" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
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
              <span className="tracking-wider uppercase">About Your Doctor</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Dr. Aarav <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Mehta</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed font-medium">
                MBBS, MS (Ophthalmology) — <span className="text-primary font-semibold">AIIMS Gold Medalist</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80"
                alt="Dr. Aarav Mehta"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[3/4] max-w-md mx-auto lg:mx-0"
              />
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-navy mb-6">A Journey Driven by Compassion</h2>
              <div className="space-y-4 font-body text-foreground/80 text-sm leading-relaxed">
                <p>
                  Growing up in a small town in Maharashtra, Dr. Aarav Mehta witnessed firsthand how preventable blindness could devastate families. When his grandmother lost her sight to untreated cataracts, he made a promise — to dedicate his life to ensuring no one else would suffer the same fate.
                </p>
                <p>
                  That promise carried him through years of rigorous training at AIIMS New Delhi, where he graduated with a gold medal in Ophthalmology. He further honed his skills through prestigious fellowships at LV Prasad Eye Institute and Moorfields Eye Hospital in London, training under some of the world's finest eye surgeons.
                </p>
                <p>
                  In 2012, Dr. Mehta returned to Pune with a vision — to build a hospital that combined world-class technology with deeply personal care. Visionary Health Hub was born from this dream, and today it stands as one of the most trusted names in eye care in western India.
                </p>
                <p>
                  With over 10,000 successful surgeries and a 98% success rate, Dr. Mehta continues to push the boundaries of ophthalmic care. But ask any of his patients, and they'll tell you — it's his warmth, patience, and ability to explain complex procedures in simple terms that truly sets him apart.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Quote */}
      <section className="bg-cream section-padding">
        <div className="container mx-auto max-w-3xl text-center">
          <Quote className="w-12 h-12 text-primary/30 mx-auto mb-6" />
          <blockquote className="text-2xl md:text-3xl font-heading font-medium text-navy italic leading-relaxed mb-6">
            "Every pair of eyes tells a story. My job is to make sure that story continues with clarity, color, and confidence."
          </blockquote>
          <p className="font-body text-muted-foreground">— Dr. Aarav Mehta</p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground">{s.value}</p>
                <p className="text-sm font-body text-primary-foreground/70 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Timeline */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Credentials</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy">Education & Fellowships</h2>
          </div>
          <div className="space-y-6">
            {credentials.map((c, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-steel-light flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-body font-semibold text-primary bg-steel-light px-2 py-0.5 rounded-full">{c.year}</span>
                    <h3 className="font-heading font-semibold text-navy">{c.title}</h3>
                  </div>
                  <p className="text-sm font-body text-muted-foreground">{c.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Recognition</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy">Awards & Honors</h2>
          </div>
          <div className="space-y-4">
            {awards.map((a, i) => (
              <Card key={i} className="border-0 shadow-md bg-background">
                <CardContent className="p-5 flex items-center gap-4">
                  <Award className="w-6 h-6 text-gold shrink-0" />
                  <p className="font-body text-sm text-foreground/80">{a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background text-center">
        <div className="container mx-auto max-w-xl">
          <h2 className="text-3xl font-heading font-bold text-navy mb-4">Ready to See Clearly?</h2>
          <p className="font-body text-muted-foreground mb-6">Book a consultation with Dr. Mehta and take the first step toward better vision.</p>
          <Button asChild size="lg" className="rounded-full font-body px-8">
            <Link to="/appointment">Book Appointment <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
