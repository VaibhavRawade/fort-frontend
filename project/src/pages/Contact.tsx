import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import bgContact from "@/assets/bg-contact.jpg";
import { sendContactMessage } from "@/services/contactService";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    toast.error("Please fill in all fields");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    toast.error("Please enter a valid email");
    return;
  }

  try {
    await sendContactMessage({
      name: form.name,
      email: form.email,
      message: form.message,
    });

    toast.success("Your message has been sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });

  } catch (error: any) {
    console.error(error);
    toast.error(error?.response?.data || "Failed to send message");
  }
};


  const inputClass = "bg-background/10 border-background/20 text-background placeholder:text-background/40 focus:border-accent";

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <img src={bgContact} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-foreground/70" />
      </div>

      <div className="pt-16">
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-background mb-3">Contact Us</h1>
              <p className="text-background/70 text-lg">Get in touch for any queries or bookings</p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-6 md:p-8 shadow-xl"
              >
                <h2 className="font-display text-2xl font-bold text-background mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} className={inputClass} />
                  <Input placeholder="Your Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} className={inputClass} />
                  <Textarea placeholder="Your Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} className={inputClass} />
                  <Button type="submit" size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full">Send Message</Button>
                </form>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
                <div className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-6 shadow-xl">
                  <h2 className="font-display text-2xl font-bold text-background mb-6">Get in Touch</h2>
                  <div className="space-y-5">
                    {[
                      { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                      { icon: Mail, label: "Email", value: "info@sahyadriforttrails.com" },
                      { icon: MapPin, label: "Address", value: "Pune, Maharashtra, India 411001" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-background">{label}</h4>
                          <p className="text-background/60 text-sm">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social icons */}
                  <div className="flex gap-3 mt-6">
                    {[Facebook, Instagram, Twitter].map((Icon, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full bg-background/10 border border-background/20 flex items-center justify-center text-background/60 hover:text-accent hover:border-accent/40 transition-colors">
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-2xl overflow-hidden border border-background/20 shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242117.68070825828!2d73.72287819453822!3d18.524564857498386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Pune, Maharashtra Location"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
