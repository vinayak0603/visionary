import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Eye, Stethoscope, Scan, ShieldCheck, Baby, Droplets,
  Phone, Star, Clock, Award, Users, CheckCircle2, MapPin, AlertTriangle, ArrowRight
} from "lucide-react";

const services = [
  { icon: Eye, title: "Comprehensive Eye Checkup", desc: "Complete vision & eye health assessment using advanced diagnostic tools." },
  { icon: Stethoscope, title: "Cataract Surgery", desc: "Painless, bladeless cataract removal with premium lens implants." },
  { icon: Scan, title: "LASIK & Vision Correction", desc: "Freedom from glasses with blade-free, FDA-approved laser technology." },
  { icon: ShieldCheck, title: "Glaucoma Treatment", desc: "Early detection & management to protect your vision long-term." },
  { icon: Eye, title: "Retina Care", desc: "Expert diagnosis & treatment for diabetic retinopathy & macular issues." },
  { icon: Baby, title: "Pediatric Eye Care", desc: "Gentle, child-friendly eye exams for early detection of vision problems." },
];

const stats = [
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "10,000+", label: "Treatments Done", icon: Users },
  { value: "4.8★", label: "Google Rating", icon: Star },
  { value: "98%", label: "Success Rate", icon: Award },
];

const reviews = [
  { name: "Priya Sharma", rating: 5, text: "Dr. Mehta performed my mother's cataract surgery. The whole process was so smooth and painless. Her vision is crystal clear now. Truly grateful!", time: "2 months ago" },
  { name: "Rajesh Kulkarni", rating: 5, text: "Got my LASIK done here. Best decision of my life — no more glasses after 20 years! The team was professional and caring throughout.", time: "1 month ago" },
  { name: "Anita Desai", rating: 5, text: "My child had a squint issue and Dr. Mehta handled it with such patience. The results are amazing. Highly recommend for pediatric eye care.", time: "3 weeks ago" },
];

const whyChoose = [
  "Board-Certified Ophthalmologist with 15+ years of expertise",
  "State-of-the-art diagnostic & surgical equipment",
  "Painless, minimally invasive procedures",
  "10,000+ successful treatments performed",
  "Personalized treatment plans for every patient",
  "Compassionate care in a calm, clean environment",
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-navy">
        {/* Advanced Background with Mesh Gradient Effect */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0A192F]" />
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[100px]" />
          <img
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1920&q=80"
            alt="Modern eye care clinic"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-3xl">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-primary-foreground/90 rounded-full px-5 py-2 text-xs font-body font-semibold mb-8 animate-fade-in shadow-xl">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="tracking-wider uppercase">15+ Years of Clinical Excellence</span>
            </div>

            {/* Glassmorphism Content Card for Maximized Readability */}
            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-up">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                Visionary Care for a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Brighter Future</span>
              </h1>

              <p className="text-xl md:text-2xl font-body text-white/80 mb-8 leading-relaxed max-w-xl">
                Experience world-class ophthalmic treatments powered by precision technology and human compassion.
              </p>

              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 p-1">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&q=80"
                    alt="Dr. Aarav Mehta"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-heading font-bold text-white leading-none">Dr. Aarav Mehta</p>
                  <p className="text-[11px] font-body text-white/50 mt-1 uppercase tracking-widest">Senior Eye Surgeon • MBBS, MS</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="h-14 rounded-full font-body text-base px-10 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                  <Link to="/appointment">Book Appointment</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="h-14 rounded-full font-body text-base px-10 border border-white/20 text-white backdrop-blur-md hover:bg-white/10 transition-all">
                  <a href="tel:+919876543210" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> Call Specialist
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-10 right-10 hidden lg:block animate-bounce-slow">
          <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-sm">
            <Eye className="w-8 h-8 text-primary/40" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-3">Specialized Eye Care Solutions</h2>
            <p className="text-muted-foreground font-body">World-class treatments tailored to your unique vision needs.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Card key={i} className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-background hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-steel-light flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <s.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-navy mb-2">{s.title}</h3>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="rounded-full font-body">
              <Link to="/services">View All Services <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-6">
                Trusted by Thousands for Better Vision
              </h2>
              <ul className="space-y-4">
                {whyChoose.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm font-body text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="rounded-full font-body mt-8">
                <Link to="/about">Meet Dr. Mehta <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80"
                alt="Advanced eye examination"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-xl p-5 hidden md:block">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((s, i) => (
                    <div key={i} className="text-center">
                      <p className="text-xl font-heading font-bold text-primary">{s.value}</p>
                      <p className="text-[11px] font-body text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Mobile stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 md:hidden">
            {stats.map((s, i) => (
              <Card key={i} className="border-0 shadow-md text-center">
                <CardContent className="p-4">
                  <s.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xl font-heading font-bold text-navy">{s.value}</p>
                  <p className="text-xs font-body text-muted-foreground">{s.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Patient Reviews</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-3">What Our Patients Say</h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <span className="font-body font-semibold text-navy">4.8</span>
              <span className="font-body text-sm text-muted-foreground">• 250+ Google Reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <Card key={i} className="border-0 shadow-md bg-background">
                <CardContent className="p-6">
                  <div className="flex mb-3">
                    {[...Array(r.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                    ))}
                  </div>
                  <p className="text-sm font-body text-foreground/80 leading-relaxed mb-4">"{r.text}"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-body font-semibold text-sm">
                        {r.name.charAt(0)}
                      </div>
                      <span className="text-sm font-body font-medium text-navy">{r.name}</span>
                    </div>
                    <span className="text-xs font-body text-muted-foreground">{r.time}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="rounded-full font-body">
              <Link to="/testimonials">Read More Reviews <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-primary">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-primary-foreground">
                  Sudden Vision Problem?
                </h3>
                <p className="text-sm font-body text-primary-foreground/70">
                  Don't wait — call our emergency helpline immediately for urgent eye care.
                </p>
              </div>
            </div>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary rounded-full px-8 py-3 font-body font-semibold hover:bg-primary-foreground/90 transition-colors shrink-0"
            >
              <Phone className="w-4 h-4" /> Call Emergency: +91 98765 43210
            </a>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm font-body font-semibold text-primary tracking-widest uppercase mb-2">Find Us</p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-6">Visit Our Clinic</h2>
              <div className="space-y-4 font-body text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-navy">Visionary Health Hub</p>
                    <p className="text-muted-foreground">42, MG Road, Near City Mall, Pune, Maharashtra 411001</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Mon – Sat: 9:00 AM – 7:00 PM</p>
                    <p className="text-muted-foreground">Sunday: 10:00 AM – 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary font-medium">+91 98765 43210</a>
                </div>
              </div>
              <Button asChild className="rounded-full font-body mt-6">
                <Link to="/contact">Get Directions <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-muted">
              <iframe
                title="Visionary Health Hub Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.252085790098!2d73.85674317528991!3d18.516726282571265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c08520e9c28d%3A0x9c1a0f539db80e05!2sMG%20Road%2C%20Pune!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
