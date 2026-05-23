import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import bgReviews from "@/assets/bg-reviews.jpg";

// ✅ IMPORT API
import { getReviews, createReview } from "@/services/reviewService";

interface Review {
  name: string;
  rating: number;
  text: string;
}

function StarRating({
  rating,
  onRate,
  interactive = false,
}: {
  rating: number;
  onRate?: (r: number) => void;
  interactive?: boolean;
}) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-5 w-5 ${
            star <= rating
              ? "fill-accent text-accent"
              : "text-background/30"
          } ${
            interactive
              ? "cursor-pointer hover:scale-110 transition-transform"
              : ""
          }`}
          onClick={() => interactive && onRate?.(star)}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (error) {
      toast.error("Failed to load reviews");
    }
  };

  // ✅ SUBMIT TO BACKEND
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !text.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await createReview({
        name: name.trim(),
        rating,
        text: text.trim(),
      });

      toast.success("Thank you for your review!");

      setName("");
      setText("");
      setRating(5);

      fetchReviews(); // 🔥 reload from DB
    } catch (error) {
      toast.error("Failed to submit review");
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Fixed background */}
      <div className="fixed inset-0 -z-10">
        <img
          src={bgReviews}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-foreground/70" />
      </div>

      <div className="pt-16">
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-background mb-3">
                Reviews
              </h1>
              <p className="text-background/70 text-lg">
                What our trekkers say about us
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl p-6 md:p-8 mb-12 shadow-xl"
            >
              <h3 className="font-display text-xl font-semibold text-background mb-4">
                Write a Review
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={100}
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
                />

                <div>
                  <p className="text-sm text-background/60 mb-2">
                    Your Rating
                  </p>
                  <StarRating
                    rating={rating}
                    onRate={setRating}
                    interactive
                  />
                </div>

                <Textarea
                  placeholder="Share your experience..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={500}
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/40"
                />

                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Submit Review
                </Button>
              </form>
            </motion.div>

            {/* Reviews */}
            <div className="space-y-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={`${review.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-background/10 backdrop-blur-lg border border-background/15 rounded-xl p-6 shadow-lg hover:bg-background/15 transition-colors"
                >
                  <Quote className="h-8 w-8 text-accent/40 mb-3" />
                  <p className="text-background/80 text-sm mb-4 italic">
                    {review.text}
                  </p>

                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-background">
                      {review.name}
                    </h4>
                    <StarRating rating={review.rating} />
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