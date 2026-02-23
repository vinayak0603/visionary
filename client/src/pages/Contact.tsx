import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Car, Navigation } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you shortly.");
  };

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
              <span className="tracking-wider uppercase">Contact Us</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Get In <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Touch</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                We're here to help. Reach out to schedule an appointment, ask a question, or seek emergency eye care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-heading font-bold text-navy mb-6">Contact Information</h2>
              <div className="space-y-5 mb-8">
                {[
                  { icon: MapPin, label: "Address", value: "42, MG Road, Near City Mall,\nPune, Maharashtra 411001" },
                  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                  { icon: Phone, label: "Emergency", value: "+91 98765 43211 (24/7)" },
                  { icon: Mail, label: "Email", value: "info@Visionary Health Hub.in" },
                  { icon: Clock, label: "Hours", value: "Mon–Sat: 9 AM – 7 PM\nSunday: 10 AM – 2 PM" },
                  { icon: Car, label: "Parking", value: "Free parking available for patients" },
                  { icon: Navigation, label: "Landmark", value: "Opposite City Mall, 2nd Floor, Mehta Complex" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-steel-light flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-body font-semibold text-primary uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm font-body text-foreground/80 whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl overflow-hidden shadow-lg aspect-video">
                <iframe
                  title="Visionary Health Hub Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.252085790098!2d73.85674317528991!3d18.516726282571265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c08520e9c28d%3A0x9c1a0f539db80e05!2sMG%20Road%2C%20Pune!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-xl sticky top-24">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-heading font-bold text-navy mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label className="font-body text-sm font-medium">Full Name *</Label>
                        <Input required placeholder="Your name" className="font-body" />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-body text-sm font-medium">Phone *</Label>
                        <Input required type="tel" placeholder="+91 98765 43210" className="font-body" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-body text-sm font-medium">Email</Label>
                      <Input type="email" placeholder="your@email.com" className="font-body" />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-body text-sm font-medium">Message *</Label>
                      <Textarea required placeholder="How can we help you?" className="font-body min-h-[120px]" />
                    </div>
                    <Button type="submit" size="lg" className="w-full rounded-full font-body">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
