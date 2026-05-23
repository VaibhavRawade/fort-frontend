import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { forts } from "@/data/forts";
import { toast } from "sonner";
import bgBooking from "@/assets/bg-booking.jpg";
import { createBooking } from "@/services/bookingService.ts";

export default function Booking() {
  const [searchParams] = useSearchParams();
  const preselectedFort = searchParams.get("fort") || "";

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    fort: preselectedFort,
    people: "",
    packageType: "",
    specialRequests: "",
  });
  const [date, setDate] = useState<Date>();

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.fort || !form.people || !form.packageType || !date) {
  //     toast.error("Please fill in all required fields");
  //     return;
  //   }
  //   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
  //     toast.error("Please enter a valid email");
  //     return;
  //   }
  //   if (!/^\+?[\d\s-]{10,15}$/.test(form.phone)) {
  //     toast.error("Please enter a valid phone number");
  //     return;
  //   }
  //   setSubmitted(true);
  // };


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.fort || !form.people || !form.packageType || !date) {
    toast.error("Please fill in all required fields");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    toast.error("Please enter a valid email");
    return;
  }

  if (!/^\+?[\d\s-]{10,15}$/.test(form.phone)) {
    toast.error("Please enter a valid phone number");
    return;
  }

  try {
    const payload = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      fortId: form.fort,
      numberOfPeople: form.people === "10+" ? 10 : Number(form.people),
      packageType: form.packageType,
      travelDate: format(date, "yyyy-MM-dd"), // ✅ important
      specialRequests: form.specialRequests,
    };

    await createBooking(payload);

    toast.success("Booking created successfully 🎉");
    setSubmitted(true);

  } catch (error: any) {
    console.error(error);
    toast.error(error?.response?.data || "Failed to create booking");
  }
};

  if (submitted) {
    return (
      <div className="relative min-h-screen">
        <div className="fixed inset-0 -z-10">
          <img src={bgBooking} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-10 max-w-md bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl shadow-2xl"
          >
            <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-background mb-2">Booking Confirmed!</h2>
            <p className="text-background/70">
              Your booking request has been successfully submitted! We'll contact you shortly with more details.
            </p>
            <Button className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => { setSubmitted(false); setForm({ fullName: "", email: "", phone: "", fort: "", people: "", packageType: "", specialRequests: "" }); setDate(undefined); }}>
              Book Another Trek
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const inputClass = "bg-background/10 border-background/20 text-background placeholder:text-background/40 focus:border-accent";
  const labelClass = "text-sm font-medium text-background/80 mb-1 block";

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <img src={bgBooking} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/80" />
      </div>

      <div className="pt-16">
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-background mb-3">Book Your Trek</h1>
              <p className="text-background/70 text-lg">Fill in the details to reserve your spot</p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4 max-w-2xl">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-6 md:p-8 space-y-5 shadow-2xl"
            >
              <div>
                <label className={labelClass}>Full Name *</label>
                <Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} maxLength={100} className={inputClass} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Email *</label>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone *</label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" maxLength={15} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Select Fort Destination *</label>
                <Select value={form.fort} onValueChange={(v) => setForm({ ...form, fort: v })}>
                  <SelectTrigger className={inputClass}><SelectValue placeholder="Choose a fort" /></SelectTrigger>
                  <SelectContent>
                    {forts.map((f) => (
                      <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Number of People *</label>
                  <Select value={form.people} onValueChange={(v) => setForm({ ...form, people: v })}>
                    <SelectTrigger className={inputClass}><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <SelectItem key={n} value={String(n)}>{n} {n === 1 ? "person" : "people"}</SelectItem>
                      ))}
                      <SelectItem value="10+">10+ (Group)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className={labelClass}>Travel Date *</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full justify-start text-left font-normal", inputClass, !date && "text-background/40")}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(d) => d < new Date()}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div>
                <label className={labelClass}>Package Type *</label>
                <Select value={form.packageType} onValueChange={(v) => setForm({ ...form, packageType: v })}>
                  <SelectTrigger className={inputClass}><SelectValue placeholder="Select package" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic — ₹999/person</SelectItem>
                    <SelectItem value="standard">Standard — ₹1,999/person</SelectItem>
                    <SelectItem value="premium">Premium — ₹3,499/person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className={labelClass}>Special Requests</label>
                <Textarea value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} placeholder="Any dietary requirements, accessibility needs, etc." maxLength={500} className={inputClass} />
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20">
                Submit Booking
              </Button>
            </motion.form>
          </div>
        </section>
      </div>
    </div>
  );
}
