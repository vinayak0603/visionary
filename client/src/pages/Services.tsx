import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Eye, Stethoscope, Scan, ShieldCheck, Baby, Droplets, Monitor, ArrowRight, CheckCircle2 } from "lucide-react";

interface ServiceSection {
  icon: any;
  title: string;
  description: string;
  symptoms: string[];
  benefits: string[];
  procedure: string;
  recovery: string;
  faqs: { q: string; a: string }[];
}

const servicesData: ServiceSection[] = [
  {
    icon: Eye,
    title: "Comprehensive Eye Examination",
    description: "A thorough, multi-step evaluation of your complete eye health using state-of-the-art diagnostic instruments. Our comprehensive exams go far beyond basic vision testing — we assess everything from corneal health to retinal integrity.",
    symptoms: ["Blurred or hazy vision", "Frequent headaches or eye strain", "Difficulty reading or driving at night", "Family history of eye disease"],
    benefits: ["Early detection of glaucoma, cataracts & macular degeneration", "Accurate prescription updates", "Digital retinal imaging for precise diagnosis", "Personalized vision care plan"],
    procedure: "The examination takes 45–60 minutes and includes visual acuity testing, refraction, slit-lamp biomicroscopy, tonometry (eye pressure), fundoscopy, and OCT imaging. No preparation is needed.",
    recovery: "No recovery needed — you can resume all normal activities immediately. If dilation drops are used, bring sunglasses as your eyes may be light-sensitive for 2–3 hours.",
    faqs: [
      { q: "How often should I get a comprehensive eye exam?", a: "Adults should get a full eye exam every 1–2 years. Those over 40 or with diabetes/family history of eye disease should come annually." },
      { q: "Is the exam painful?", a: "Not at all. The entire process is non-invasive and comfortable." },
      { q: "Can children undergo this examination?", a: "Yes, we offer age-appropriate eye exams for children as young as 3 years old." },
    ],
  },
  {
    icon: Stethoscope,
    title: "Cataract Surgery",
    description: "Micro-incision, bladeless phacoemulsification cataract surgery with premium intraocular lens (IOL) implants. We use the latest femtosecond laser-assisted technology for unmatched precision and faster healing.",
    symptoms: ["Cloudy or foggy vision", "Colors appearing faded", "Difficulty with night driving", "Frequent changes in glass prescription", "Glare sensitivity"],
    benefits: ["Painless 15-minute procedure", "No injections, no stitches, no patches", "Premium multifocal & toric IOL options", "Vision restoration within 24 hours", "Walk-in, walk-out same-day surgery"],
    procedure: "The clouded natural lens is gently broken up using ultrasound energy through a tiny 2.2mm incision and replaced with a foldable artificial lens. The incision self-seals without stitches.",
    recovery: "Most patients see clearly within 24 hours. Antibiotic and anti-inflammatory drops are used for 4–6 weeks. Avoid rubbing eyes and heavy lifting for 2 weeks.",
    faqs: [
      { q: "Is cataract surgery painful?", a: "No. The procedure is performed under topical anesthesia (numbing drops). You'll feel no pain during or after surgery." },
      { q: "How long does the surgery take?", a: "The actual procedure takes only 10–15 minutes per eye." },
      { q: "What type of lens is implanted?", a: "We offer monofocal, multifocal, toric (for astigmatism), and extended depth-of-focus IOLs based on your lifestyle needs." },
      { q: "When can I return to work?", a: "Most patients return to desk work within 2–3 days and full activity within a week." },
    ],
  },
  {
    icon: Scan,
    title: "LASIK Surgery",
    description: "Blade-free, 100% laser LASIK and PRK procedures for permanent freedom from glasses and contact lenses. We use advanced wavefront-guided technology for customized corneal reshaping.",
    symptoms: ["Dependence on glasses or contacts", "Myopia (nearsightedness)", "Hyperopia (farsightedness)", "Astigmatism"],
    benefits: ["Permanent vision correction", "Painless 10-minute procedure", "Results visible within hours", "FDA-approved technology", "Over 96% of patients achieve 20/20 vision"],
    procedure: "A precise femtosecond laser creates a thin corneal flap. An excimer laser then reshapes the underlying cornea to correct refractive errors. The flap is repositioned and heals naturally.",
    recovery: "Vision improvement is noticed within hours. Most patients return to work in 1–2 days. Avoid swimming and contact sports for 2–4 weeks. Dry eye drops may be needed temporarily.",
    faqs: [
      { q: "Am I a good candidate for LASIK?", a: "Ideal candidates are 18+ years old with a stable prescription for at least one year, healthy corneas, and no autoimmune conditions." },
      { q: "Is LASIK permanent?", a: "Yes, the corneal reshaping is permanent. A small percentage may need an enhancement procedure years later." },
      { q: "What are the risks?", a: "LASIK is one of the safest elective procedures. Temporary dry eyes and halos are common but resolve within weeks." },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Glaucoma Management",
    description: "Comprehensive glaucoma screening, monitoring, and treatment using the latest diagnostic and therapeutic technologies. Early detection is critical — glaucoma is the 'silent thief of sight.'",
    symptoms: ["Gradual loss of peripheral vision", "Tunnel vision in advanced stages", "Eye pain with nausea (acute glaucoma)", "Halos around lights", "Often NO early symptoms"],
    benefits: ["Early detection with OCT & visual field testing", "Customized medical therapy", "Laser trabeculoplasty options", "Minimally invasive glaucoma surgery (MIGS)", "Long-term monitoring plans"],
    procedure: "Treatment depends on the type and severity. Options include prescription eye drops, selective laser trabeculoplasty (SLT), and micro-invasive surgical procedures to improve fluid drainage.",
    recovery: "Eye drops require lifelong use in most cases. Laser procedures have minimal downtime (1–2 days). Surgical recovery is typically 1–2 weeks.",
    faqs: [
      { q: "Can glaucoma be cured?", a: "Glaucoma cannot be reversed, but with early detection and proper treatment, vision loss can be prevented." },
      { q: "Who is at risk for glaucoma?", a: "People over 40, those with family history, diabetics, and people of African or Asian descent have higher risk." },
      { q: "How often should I be screened?", a: "Annual screening is recommended for everyone over 40, or earlier if you have risk factors." },
    ],
  },
  {
    icon: Eye,
    title: "Retina Treatment",
    description: "Expert diagnosis and management of retinal conditions including diabetic retinopathy, macular degeneration, retinal detachment, and vascular occlusions using advanced imaging and treatment modalities.",
    symptoms: ["Sudden floaters or flashes of light", "Shadow or curtain over vision", "Distorted or wavy central vision", "Gradual loss of color vision", "Dark spots in central vision"],
    benefits: ["High-resolution OCT & fundus angiography", "Anti-VEGF injection therapy", "Retinal laser photocoagulation", "Vitreoretinal surgical expertise", "Diabetic eye care programs"],
    procedure: "Treatment varies from anti-VEGF injections (painless, in-office) to laser therapy and vitrectomy surgery depending on the condition. All procedures use state-of-the-art equipment.",
    recovery: "Injection treatments require no downtime. Laser procedures: 1–2 days rest. Vitrectomy surgery: 2–4 weeks recovery with specific positioning requirements.",
    faqs: [
      { q: "What is diabetic retinopathy?", a: "It's damage to retinal blood vessels caused by diabetes. Regular screening can detect it before vision is affected." },
      { q: "Are retinal injections painful?", a: "The eye is numbed with anesthetic drops, so you feel only mild pressure. The injection takes seconds." },
      { q: "Can retinal detachment be prevented?", a: "Not always, but regular eye exams can detect tears before they become detachments, enabling preventive laser treatment." },
    ],
  },
  {
    icon: Baby,
    title: "Pediatric Eye Care",
    description: "Gentle, child-friendly comprehensive eye examinations and treatments. Early detection of vision problems is crucial for children's development, learning, and overall well-being.",
    symptoms: ["Squinting or sitting too close to screens", "Frequent eye rubbing", "Head tilting while reading", "Poor academic performance", "One eye turning in or out (strabismus)"],
    benefits: ["Age-appropriate, fun examination environment", "Amblyopia (lazy eye) detection & treatment", "Strabismus management", "Myopia control programs", "School vision screening"],
    procedure: "Pediatric exams include visual acuity testing with age-appropriate charts, cover test, retinoscopy, and dilated fundus examination. We use child-friendly techniques to ensure cooperation.",
    recovery: "Most exams are non-invasive with no recovery needed. If dilation is performed, children may have light sensitivity for 2–3 hours.",
    faqs: [
      { q: "At what age should my child first see an eye doctor?", a: "The first comprehensive eye exam should be at 6 months, then at age 3, and before starting school. Annual exams thereafter." },
      { q: "Can children wear contact lenses?", a: "Yes, children as young as 8–10 can safely wear contacts with proper guidance and hygiene training." },
      { q: "What is amblyopia?", a: "Also called 'lazy eye,' it's when one eye doesn't develop proper vision. Early treatment with patching or atropine drops is highly effective." },
    ],
  },
  {
    icon: Droplets,
    title: "Dry Eye Treatment",
    description: "Comprehensive evaluation and personalized management of dry eye disease using the latest diagnostic tools and therapeutic approaches including meibomian gland expression and intense pulsed light therapy.",
    symptoms: ["Gritty or sandy feeling in eyes", "Burning or stinging sensation", "Excessive tearing (paradoxical)", "Blurred vision that improves with blinking", "Eye fatigue especially with screens"],
    benefits: ["Root cause diagnosis with meibography", "Customized treatment protocols", "IPL (Intense Pulsed Light) therapy", "Meibomian gland expression", "Lifestyle & ergonomic guidance"],
    procedure: "After comprehensive dry eye testing including tear film analysis, meibography, and osmolarity testing, we create a personalized plan combining drops, warm compresses, and advanced therapies.",
    recovery: "Dry eye management is ongoing. Most patients notice improvement within 2–4 weeks of starting treatment. Regular follow-ups ensure optimal results.",
    faqs: [
      { q: "Is dry eye a serious condition?", a: "While not sight-threatening in most cases, chronic dry eye significantly impacts quality of life and can lead to corneal damage if untreated." },
      { q: "Can screen time cause dry eye?", a: "Yes, prolonged screen use reduces blink rate by up to 60%, contributing significantly to dry eye symptoms." },
      { q: "Are artificial tears enough?", a: "For mild cases, quality artificial tears help. Moderate to severe cases often need prescription drops, in-office treatments, or combination therapy." },
    ],
  },
];

const Services = () => {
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
              <span className="tracking-wider uppercase">Our Services</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Specialized Eye <br />
                <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Care Solutions</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                Comprehensive ophthalmic treatments powered by advanced technology and 15+ years of clinical expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <div>
        {servicesData.map((service, i) => (
          <section key={i} className={`section-padding ${i % 2 === 0 ? "bg-background" : "bg-cream"}`}>
            <div className="container mx-auto max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-steel-light flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy">{service.title}</h2>
              </div>
              <p className="font-body text-foreground/80 text-sm leading-relaxed mb-8">{service.description}</p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-heading font-semibold text-navy mb-3">Symptoms & When You Need It</h3>
                  <ul className="space-y-2">
                    {service.symptoms.map((s, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm font-body text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-navy mb-3">Key Benefits</h3>
                  <ul className="space-y-2">
                    {service.benefits.map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm font-body text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-navy mb-2">Procedure Overview</h3>
                    <p className="text-sm font-body text-foreground/80 leading-relaxed">{service.procedure}</p>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-navy mb-2">Recovery Information</h3>
                    <p className="text-sm font-body text-foreground/80 leading-relaxed">{service.recovery}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-heading font-semibold text-navy mb-4">Frequently Asked Questions</h3>
                <Accordion type="single" collapsible className="w-full">
                  {service.faqs.map((faq, j) => (
                    <AccordionItem key={j} value={`${i}-${j}`} className="border-b border-border/50">
                      <AccordionTrigger className="text-sm font-body text-left font-medium text-navy hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm font-body text-foreground/70 leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              <Button asChild className="rounded-full font-body">
                <Link to="/appointment">Schedule Consultation <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </div>
          </section>
        ))}
      </div>
    </Layout>
  );
};

export default Services;
