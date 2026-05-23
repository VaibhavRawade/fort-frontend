import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-fort.jpg";
import { forts } from "@/data/forts";

const featured = forts.slice(0, 4);

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Sahyadri Fort at sunrise"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-3xl"
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-4">
            Explore the Mighty Forts of Maharashtra
          </h1>
          <p className="text-background/80 text-lg md:text-xl mb-8">
            Trek through history. Discover ancient fortresses perched atop the Sahyadri mountains with expert-guided tours.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/booking">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Book Now
              </Button>
            </Link>
            <Link to="/destinations">
              <Button size="lg" variant="outline" className="border-background/50 text-background hover:bg-background/10">
                Explore More
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Gateway to Sahyadri Adventures
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Sahyadri Fort Trails is a passionate team of trekkers and history enthusiasts dedicated to bringing you the best fort trekking experiences in Maharashtra. From easy weekend getaways to challenging multi-day treks, we make every journey unforgettable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Forts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Destinations
            </h2>
            <p className="text-muted-foreground">Discover our most popular fort treks</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((fort, i) => (
              <motion.div
                key={fort.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-lg overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={fort.image}
                    alt={fort.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <span className="absolute top-3 right-3 bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded">
                    {fort.difficulty}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">{fort.name}</h3>
                  <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
                    <MapPin className="h-3.5 w-3.5" /> {fort.location}
                  </p>
                  <Link to={`/booking?fort=${fort.id}`}>
                    <Button variant="link" className="p-0 mt-3 text-accent hover:text-accent/80">
                      Book Trek <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/destinations">
              <Button variant="outline" size="lg">
                View All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial snippet */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-accent text-accent" />
            ))}
          </div>
          <p className="text-lg italic opacity-90 mb-4">
            "An incredible experience trekking to Rajgad with Sahyadri Fort Trails. The guides were knowledgeable, the views were breathtaking, and the organization was top-notch!"
          </p>
          <p className="font-semibold">— Priya Deshmukh, Pune</p>
        </div>
      </section>
    </div>
  );
}
