import { useState, useEffect } from 'react';
import { Star, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoReview {
  name: string;
  event: string;
  stars: number;
  quote: string;
  thumbnail: string;
  videoUrl: string;
}

const InfiniteVideoReviews = ({ reviews }: { reviews: VideoReview[] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const prev = () => setCurrent(c => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent(c => (c + 1) % reviews.length);

  const r = reviews[current];

  return (
    <div className="px-4">
      <div className="relative bg-secondary rounded-2xl overflow-hidden shadow-card">
        {/* Arrows */}
        <button onClick={prev} className="absolute left-2 top-24 z-10 w-7 h-7 rounded-full bg-card/80 flex items-center justify-center text-foreground">
          <ChevronLeft size={16} />
        </button>
        <button onClick={next} className="absolute right-2 top-24 z-10 w-7 h-7 rounded-full bg-card/80 flex items-center justify-center text-foreground">
          <ChevronRight size={16} />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="relative h-44 flex items-center justify-center"
              style={{ background: `url(${r.thumbnail}) center/cover` }}
            >
              <div className="absolute inset-0 bg-foreground/30" />
              <a
                href={r.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-gold"
              >
                <Play size={24} fill="currentColor" />
              </a>
              <span className="absolute bottom-3 left-3 bg-foreground/70 text-card text-[10px] font-medium px-2 py-1 rounded">
                Watch Review
              </span>
            </div>
            <div className="p-4">
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} size={14} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground italic mb-2">"{r.quote}"</p>
              <p className="text-sm font-bold">{r.name}</p>
              <p className="text-[10px] text-muted-foreground">{r.event}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 pb-3">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-primary' : 'bg-border'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteVideoReviews;
