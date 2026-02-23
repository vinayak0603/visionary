import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const faqs = [
  { q: "Is LASIK surgery safe?", a: "Yes, LASIK is one of the safest elective procedures performed worldwide. With over 35 million procedures done globally, the success rate is above 96%. Dr. Mehta uses FDA-approved, blade-free technology for maximum safety and precision. Serious complications are extremely rare when performed by an experienced surgeon." },
  { q: "Is cataract surgery painful?", a: "No, cataract surgery is completely painless. The eye is numbed with topical anesthetic drops — no injections are needed. The procedure takes only 10–15 minutes, and most patients describe feeling only mild pressure. Post-operative discomfort is minimal and well-managed with drops." },
  { q: "How long does recovery take after eye surgery?", a: "Recovery varies by procedure. LASIK patients typically see clearly within hours and return to work in 1–2 days. Cataract surgery patients regain vision within 24 hours with full recovery in 4–6 weeks. Retinal procedures may require 2–4 weeks. Dr. Mehta provides detailed, personalized recovery plans." },
  { q: "What is the cost of eye surgery at Visionary Health Hub?", a: "Costs vary based on the procedure and technology used. We believe in transparent pricing with no hidden fees. During your consultation, we provide a complete cost breakdown. We also offer flexible payment options and work with major insurance providers." },
  { q: "Do you accept health insurance?", a: "Yes, we accept most major health insurance plans including cashless facilities with select providers. Our billing team assists with pre-authorization and claims processing. Please bring your insurance card to your first appointment for verification." },
  { q: "How often should I get an eye checkup?", a: "Adults with no known eye problems should have a comprehensive exam every 1–2 years. After age 40, annual exams are recommended due to increased risk of glaucoma and cataracts. Diabetics and those with family history of eye disease should be examined annually regardless of age." },
  { q: "Can children undergo eye tests at Visionary Health Hub?", a: "Absolutely! We offer specialized pediatric eye care with age-appropriate, fun examination techniques. The American Academy of Ophthalmology recommends first exams at 6 months, then at age 3, and before starting school. Early detection of amblyopia and strabismus is crucial for successful treatment." },
  { q: "Are same-day appointments available?", a: "Yes, we accommodate same-day appointments for urgent cases whenever possible. For eye emergencies like sudden vision loss, flashes, floaters, or injuries, we prioritize immediate care. Call our helpline and we'll do our best to see you the same day." },
  { q: "What should I bring to my first appointment?", a: "Please bring your current glasses/contacts, any previous eye records or prescriptions, your health insurance card, a list of current medications, and any referral letters. Arriving 15 minutes early helps us complete registration smoothly." },
  { q: "Can I drive after an eye examination?", a: "If your eyes are dilated during the exam (which takes 20–30 minutes), your vision will be blurry and light-sensitive for 2–3 hours. We recommend bringing sunglasses and arranging for someone to drive you home after dilation. Non-dilated exams don't affect driving." },
];

const FAQ = () => {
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
              <span className="tracking-wider uppercase">FAQs</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Frequently Asked <br />
                <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Questions</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                Clear, professional answers to common questions about our advanced ophthalmic treatments and patient care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background rounded-xl border-0 shadow-sm px-6 data-[state=open]:shadow-md transition-shadow">
                <AccordionTrigger className="text-sm md:text-base font-body font-medium text-navy hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm font-body text-foreground/70 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="font-body text-muted-foreground mb-4">Still have questions?</p>
            <Button asChild className="rounded-full font-body">
              <Link to="/contact">Contact Us <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
