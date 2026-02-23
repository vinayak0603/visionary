import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useState } from "react";
import { CalendarIcon, Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const Appointment = () => {
  const [date, setDate] = useState<Date>();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Appointment request received! We'll confirm shortly.");
  };

  if (submitted) {
    return (
      <Layout>
        <section className="section-padding bg-cream min-h-[60vh] flex items-center justify-center">
          <div className="text-center max-w-md mx-auto animate-fade-up">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-navy mb-3">Appointment Requested!</h2>
            <p className="font-body text-muted-foreground mb-6">
              Thank you for choosing Visionary Health Hub. Our team will contact you within 2 hours to confirm your appointment.
            </p>
            <Button onClick={() => setSubmitted(false)} className="rounded-full font-body">
              Book Another Appointment
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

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
              <span className="tracking-wider uppercase">Book Appointment</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Schedule Your <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Visit</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                Take the first step toward clearer vision. Book your consultation with Dr. Aarav Mehta today.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-2xl">
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className="font-body text-sm font-medium">Full Name *</Label>
                    <Input required placeholder="Your full name" className="font-body" />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-body text-sm font-medium">Phone Number *</Label>
                    <Input required type="tel" placeholder="+91 98765 43210" className="font-body" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-sm font-medium">Email</Label>
                  <Input type="email" placeholder="your@email.com" className="font-body" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label className="font-body text-sm font-medium">Preferred Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full justify-start text-left font-body font-normal", !date && "text-muted-foreground")}>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus className="p-3 pointer-events-auto" disabled={(d) => d < new Date()} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-body text-sm font-medium">Preferred Time *</Label>
                    <Select>
                      <SelectTrigger className="font-body">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"].map((t) => (
                          <SelectItem key={t} value={t} className="font-body">{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-sm font-medium">Type of Consultation *</Label>
                  <Select>
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Select consultation type" />
                    </SelectTrigger>
                    <SelectContent>
                      {["General Eye Checkup", "Cataract Consultation", "LASIK Evaluation", "Glaucoma Screening", "Retina Examination", "Pediatric Eye Care", "Dry Eye Assessment", "Emergency / Urgent Care"].map((t) => (
                        <SelectItem key={t} value={t} className="font-body">{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-sm font-medium">Symptoms / Message</Label>
                  <Textarea placeholder="Describe your symptoms or any message for the doctor..." className="font-body min-h-[100px]" />
                </div>
                <Button type="submit" size="lg" className="w-full rounded-full font-body text-base">
                  Request Appointment
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="font-body text-sm text-muted-foreground mb-3">Prefer quick booking?</p>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Visionary Health Hub%20Eye%20Hospital."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] text-primary-foreground rounded-full px-6 py-3 font-body font-semibold transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> Book via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Appointment;
