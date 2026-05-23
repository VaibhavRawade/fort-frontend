import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { forts } from "@/data/forts";
import bgDestinations from "@/assets/bg-destinations.jpg";

export default function Destinations() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed background */}
      <div className="fixed inset-0 -z-10">
        <img src={bgDestinations} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-foreground/80" />
      </div>

      <div className="pt-16">
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-background mb-3">Fort Destinations</h1>
              <p className="text-background/70 text-lg">Explore the iconic forts of the Sahyadri range</p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {forts.map((fort, i) => (
                <motion.div
                  key={fort.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-xl overflow-hidden bg-background/10 backdrop-blur-lg border border-background/20 shadow-xl hover:shadow-2xl hover:bg-background/15 transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={fort.image}
                      alt={fort.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      width={1024}
                      height={768}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                    <span className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm ${
                      fort.difficulty === "Easy"
                        ? "bg-primary/80 text-primary-foreground"
                        : fort.difficulty === "Moderate"
                        ? "bg-secondary/80 text-secondary-foreground"
                        : "bg-accent/80 text-accent-foreground"
                    }`}>
                      {fort.difficulty}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-semibold text-background">{fort.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-background/60">
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {fort.location}</span>
                      <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5" /> {fort.altitude}</span>
                    </div>
                    <p className="text-background/50 text-sm mt-3 line-clamp-3">{fort.description}</p>
                    <div className="flex gap-3 mt-4">
                      <Link to={`/booking?fort=${fort.id}`}>
                        <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">Book Trek</Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
