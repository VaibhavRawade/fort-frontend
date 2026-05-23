import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import bgGallery from "@/assets/bg-gallery.jpg";
import gallerySunrise from "@/assets/gallery-sunrise.jpg";
import galleryTrekking from "@/assets/gallery-trekking.jpg";
import galleryArchitecture from "@/assets/gallery-architecture.jpg";
import gallerySunrise2 from "@/assets/gallery-sunrise2.jpg";
import galleryTrekking2 from "@/assets/gallery-trekking2.jpg";
import galleryArchitecture2 from "@/assets/gallery-architecture2.jpg";
import fortRajgad from "@/assets/fort-rajgad.jpg";
import fortSinhagad from "@/assets/fort-sinhagad.jpg";
import fortRaigad from "@/assets/fort-raigad.jpg";

const categories = ["All", "Sunrise", "Trekking", "Fort Architecture"] as const;

const images = [
  { src: gallerySunrise, category: "Sunrise", alt: "Golden sunrise over Sahyadri" },
  { src: galleryTrekking, category: "Trekking", alt: "Trekkers on mountain trail" },
  { src: galleryArchitecture, category: "Fort Architecture", alt: "Fort entrance gate" },
  { src: gallerySunrise2, category: "Sunrise", alt: "Misty morning sunrise" },
  { src: galleryTrekking2, category: "Trekking", alt: "Cliff edge trek path" },
  { src: galleryArchitecture2, category: "Fort Architecture", alt: "Ancient stone pillars" },
  { src: fortRajgad, category: "Fort Architecture", alt: "Rajgad fort aerial" },
  { src: fortSinhagad, category: "Trekking", alt: "Sinhagad fort ruins" },
  { src: fortRaigad, category: "Fort Architecture", alt: "Raigad fort gate" },
];

export default function Gallery() {
  const [filter, setFilter] = useState<string>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <div className="relative min-h-screen">
      {/* Fixed background */}
      <div className="fixed inset-0 -z-10">
        <img src={bgGallery} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" />
      </div>

      <div className="pt-16">
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-background mb-3">Photo Gallery</h1>
              <p className="text-background/70 text-lg">Stunning visuals from our fort expeditions</p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4">
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === cat
                      ? "bg-accent text-accent-foreground shadow-lg shadow-accent/30"
                      : "bg-background/10 backdrop-blur-sm text-background/80 hover:bg-background/20 border border-background/20"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="cursor-pointer rounded-xl overflow-hidden aspect-[4/3] group relative"
                  onClick={() => setLightbox(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    width={1024}
                    height={768}
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-end">
                    <p className="text-background text-sm font-medium p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      {img.alt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-background hover:text-accent transition-colors" onClick={() => setLightbox(null)}>
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox}
              alt="Full view"
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
