import Layout from "@/components/Layout";
import { useState } from "react";

const images = [
  { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80", alt: "Modern clinic reception area", label: "Reception" },
  { src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&q=80", alt: "Advanced eye testing equipment", label: "Diagnostics Lab" },
  { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80", alt: "State-of-the-art operation theatre", label: "Operation Theatre" },
  { src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80", alt: "Caring medical staff", label: "Our Team" },
  { src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&q=80", alt: "Clean consultation room", label: "Consultation Room" },
  { src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80", alt: "Patient care area", label: "Patient Lounge" },
  { src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80", alt: "Advanced LASIK equipment", label: "LASIK Suite" },
  { src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80", alt: "Dr. Mehta with patient", label: "Doctor with Patient" },
];

const Gallery = () => {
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
              <span className="tracking-wider uppercase">Gallery</span>
            </div>

            <div className="backdrop-blur-sm bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 tracking-tight">
                Our Clinic & <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Facilities</span>
              </h1>
              <p className="text-lg md:text-xl font-body text-white/70 leading-relaxed max-w-xl">
                A glimpse into our state-of-the-art facilities designed for patient comfort, safety, and world-class ophthalmic care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {images.map((img, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer aspect-[4/3]">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-sm font-body font-semibold text-primary-foreground">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
