import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, ChevronRight, ChevronLeft, Phone, MessageCircle, Gift, MapPin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cateringPackages } from '@/data/menuData';
import InfiniteTestimonials from '@/components/InfiniteTestimonials';
import InfiniteVideoReviews from '@/components/InfiniteVideoReviews';

import heroImg from '@/assets/hero-catering.jpg';
import aboutImg from '@/assets/about-chef.jpg';
import dosaImg from '@/assets/dish-dosa.jpg';
import biryaniImg from '@/assets/dish-biryani.jpg';
import portfolioWedding from '@/assets/portfolio-wedding.jpg';
import portfolioCorporate from '@/assets/portfolio-corporate.jpg';
import portfolioBirthday from '@/assets/portfolio-birthday.jpg';
import portfolioEngagement from '@/assets/portfolio-engagement.jpg';
import portfolioTemple from '@/assets/portfolio-temple.jpg';
import portfolioReception from '@/assets/portfolio-reception.jpg';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const fadeLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const fadeRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5, ease: 'easeOut' },
};

const offers = [
  { emoji: '💒', title: 'Wedding Season', badge: 'Limited', badgeColor: 'bg-primary', desc: 'Free dessert counter with 10+ varieties on bookings before April 30', },
  { emoji: '🪔', title: 'Diwali Package', badge: 'Festival', badgeColor: 'bg-primary', desc: 'Special festive menu starting from ₹350/plate with sweets included', },
  { emoji: '🏢', title: 'Corporate Deal', badge: 'Popular', badgeColor: 'bg-primary', desc: '20% off on corporate lunch orders above 100 plates', },
];

const portfolio = [
  { img: portfolioWedding, label: 'Wedding Feast', span: 'row-span-2' },
  { img: portfolioCorporate, label: 'Corporate Event' },
  { img: portfolioBirthday, label: 'Birthday Party' },
  { img: portfolioEngagement, label: 'Engagement' },
  { img: portfolioTemple, label: 'Temple Festival' },
  { img: portfolioReception, label: 'Grand Reception', span: 'col-span-2' },
];

const testimonials = [
  { stars: 5, text: '"Amazing food for our wedding! Every guest loved the authentic Tamil Nadu flavors."', name: 'Priya R.', event: 'Wedding Reception' },
  { stars: 5, text: '"The food was extraordinary! Every guest complimented the authentic flavors."', name: 'Rajesh Kumar', event: 'Wedding Reception' },
  { stars: 4, text: '"Best catering service in Chennai. Professional and timely every time."', name: 'Karthik S.', event: 'Corporate Event' },
  { stars: 5, text: '"Absolutely loved the Biryani! Perfectly spiced and served hot. Will order again."', name: 'Meena D.', event: 'Birthday Party' },
  { stars: 5, text: '"Our temple event was a huge success thanks to Samson Kitchen. 500 guests, zero complaints!"', name: 'Senthil M.', event: 'Temple Festival' },
  { stars: 5, text: '"The dessert counter was the highlight of our reception. Everyone raved about it!"', name: 'Anitha K.', event: 'Engagement' },
];

const videoReviews = [
  { name: 'Rajesh Kumar', event: 'Wedding Reception', stars: 5, quote: 'The food was extraordinary! Every guest complimented the authentic flavors.', thumbnail: portfolioWedding, videoUrl: 'https://wa.me/919876543210?text=I%20want%20to%20see%20video%20reviews' },
  { name: 'Deepa S.', event: 'Corporate Lunch', stars: 5, quote: 'Professional setup, delicious food, and on-time delivery. Highly recommend!', thumbnail: portfolioCorporate, videoUrl: 'https://wa.me/919876543210?text=I%20want%20to%20see%20video%20reviews' },
  { name: 'Arun V.', event: 'Birthday Celebration', stars: 5, quote: 'My kids loved the special menu. Everything was fresh and tasty!', thumbnail: portfolioBirthday, videoUrl: 'https://wa.me/919876543210?text=I%20want%20to%20see%20video%20reviews' },
  { name: 'Lakshmi P.', event: 'Engagement Ceremony', stars: 5, quote: 'Beautiful presentation and authentic taste. Our families were impressed!', thumbnail: portfolioEngagement, videoUrl: 'https://wa.me/919876543210?text=I%20want%20to%20see%20video%20reviews' },
  { name: 'Suresh N.', event: 'Temple Festival', stars: 4, quote: 'Fed 1000 guests flawlessly. The organization was impeccable.', thumbnail: portfolioTemple, videoUrl: 'https://wa.me/919876543210?text=I%20want%20to%20see%20video%20reviews' },
];

const stats = [
  { icon: '🏆', value: '15+', label: 'Years Experience' },
  { icon: '👥', value: '5000+', label: 'Events Served' },
  { icon: '🕐', value: '24/7', label: 'Availability' },
  { icon: '⭐', value: '4.9', label: 'Rating' },
];

const featuredDishes = [
  { img: dosaImg, name: 'Masala Dosa', desc: 'Crispy & Authentic' },
  { img: biryaniImg, name: 'Chicken Biryani', desc: 'Aromatic & Flavorful' },
];
const heroSlides = [
  { img: heroImg, badge: '✨ Premium Catering', title: 'Samson Kitchen Catering Services', subtitle: 'Authentic flavors for weddings & events' },
  { img: portfolioWedding, badge: '💒 Wedding Special', title: 'Grand Wedding Feasts', subtitle: 'Make your special day unforgettable' },
  { img: portfolioCorporate, badge: '🏢 Corporate', title: 'Corporate Event Catering', subtitle: 'Professional service for your business events' },
  { img: portfolioEngagement, badge: '💍 Celebrations', title: 'Engagement & Reception', subtitle: 'Beautiful food for beautiful moments' },
];

const HeroCarousel = ({ navigate }: { navigate: (path: string) => void }) => {
  const [current, setCurrent] = useState(0);

  // Preload all hero images
  useEffect(() => {
    heroSlides.forEach(s => {
      const img = new Image();
      img.src = s.img;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <div className="px-4 mb-6">
      <div className="relative rounded-2xl overflow-hidden shadow-gold h-52">
        {/* Hidden preloaded images */}
        {heroSlides.map((s, i) => (
          <img key={i} src={s.img} alt="" className="hidden" />
        ))}

        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img src={slide.img} alt={slide.title} className="w-full h-52 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <span className="inline-block bg-gradient-gold text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-2">
                {slide.badge}
              </span>
              <h2 className="font-display text-xl font-bold text-card mb-1">{slide.title}</h2>
              <p className="text-card/80 text-xs">{slide.subtitle}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={() => navigate('/menu')} className="bg-gradient-gold text-primary-foreground text-xs font-bold px-4 py-2 rounded-full">
                  Explore Menu →
                </button>
                <button className="bg-card/20 text-card text-xs font-semibold px-4 py-2 rounded-full border border-card/30">
                  All Deals
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-2 right-3 flex gap-1.5 z-10">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-card' : 'bg-card/40'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-4 overflow-x-hidden">
      {/* Search */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 bg-card rounded-xl px-4 py-3 shadow-card border border-border">
          <Search size={18} className="text-muted-foreground" />
          <input placeholder="Search dishes, events..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        </div>
      </div>

      {/* Category Circles */}
      <div className="flex justify-around px-4 py-4 overflow-x-auto no-scrollbar">
        {cateringPackages.slice(0, 4).map((pkg) => (
          <button key={pkg.id} onClick={() => navigate('/menu')} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-gold">
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <span className="text-xs font-medium text-center leading-tight w-16">{pkg.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Hero Banner Carousel */}
      <HeroCarousel navigate={navigate} />

      <motion.section {...fadeLeft} className="px-4 mb-6">
        <img src={aboutImg} alt="Our Chef" className="w-full h-56 object-cover rounded-2xl mb-4 shadow-card" loading="lazy" />
        <h2 className="font-display text-lg font-bold mb-2">About Us</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          With over 15 years of experience, we bring the authentic taste of Tamil Nadu to your special occasions. From intimate gatherings to grand weddings, our expert chefs craft every meal with love.
        </p>
      </motion.section>

      {/* Menu Grid */}
      <motion.section {...scaleIn} className="px-4 mb-6">
        <h2 className="font-display text-lg font-bold mb-3">Our Packages</h2>
        <div className="grid grid-cols-2 gap-3">
          {cateringPackages.slice(0, 4).map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => navigate('/menu')}
              className="relative rounded-xl overflow-hidden shadow-card h-36"
            >
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-3">
                <h3 className="text-card font-display font-bold text-sm">{pkg.name}</h3>
                <div className="flex items-center gap-1 text-card/80 text-[10px]">
                  Package {pkg.number}
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* Special Offers */}
      <motion.section {...fadeRight} className="px-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Gift size={20} className="text-primary" />
          <h2 className="font-display text-lg font-bold">Special Offers</h2>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Grab these limited-time deals</p>
        <div className="space-y-3">
          {offers.map((o, i) => (
            <div key={i} className="bg-card rounded-xl p-4 shadow-card border border-border relative">
              <span className={`absolute top-3 right-3 ${o.badgeColor} text-primary-foreground text-[10px] font-bold px-2.5 py-0.5 rounded-full`}>
                {o.badge}
              </span>
              <h3 className="font-display font-bold text-sm mb-1">{o.emoji} {o.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{o.desc}</p>
              <button className="text-xs font-semibold text-primary">✨ Claim Offer →</button>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Featured Dishes */}
      <motion.section {...fadeLeft} className="px-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold">Featured Dishes</h2>
          <button onClick={() => navigate('/menu')} className="text-primary text-xs font-semibold flex items-center gap-0.5">
            See All <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featuredDishes.map((d, i) => (
            <div key={i} className="bg-card rounded-xl overflow-hidden shadow-card border border-border">
              <img src={d.img} alt={d.name} className="w-full h-28 object-cover" loading="lazy" />
              <div className="p-3">
                <h3 className="font-semibold text-sm">{d.name}</h3>
                <p className="text-[10px] text-muted-foreground">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Custom Catering CTA */}
      <motion.section {...scaleIn} className="px-4 mb-6">
        <div className="bg-gradient-gold-light rounded-2xl p-5 border border-border">
          <h2 className="font-display text-lg font-bold mb-1">Need Custom Catering?</h2>
          <p className="text-xs text-muted-foreground mb-4">Tell us your requirements and we'll create a personalized menu for your event.</p>
          <div className="flex flex-wrap gap-2">
            <a href="https://wa.me/919876543210?text=I%20need%20a%20custom%20catering%20quote" target="_blank" rel="noopener noreferrer"
              className="border-2 border-primary text-primary text-xs font-bold px-4 py-2 rounded-full">
              Get Custom Quote
            </a>
            <a href="tel:+919876543210" className="border-2 border-border text-foreground text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1">
              <Phone size={12} /> Call
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
              className="border-2 border-border text-foreground text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1">
              <MessageCircle size={12} /> WhatsApp
            </a>
          </div>
        </div>
      </motion.section>

      {/* Portfolio */}
      <motion.section {...fadeUp} className="px-4 mb-6">
        <h2 className="font-display text-lg font-bold mb-1">Our Portfolio</h2>
        <p className="text-xs text-muted-foreground mb-3">Events we've proudly catered</p>
        <div className="grid grid-cols-2 gap-2 auto-rows-[120px]">
          {portfolio.map((p, i) => (
            <div key={i} className={`relative rounded-xl overflow-hidden ${p.span || ''}`}>
              <img src={p.img} alt={p.label} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <span className="absolute bottom-2 left-2 text-card text-xs font-bold">{p.label}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section {...scaleIn} className="px-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((s, i) => (
            <div key={i} className="bg-card rounded-xl p-4 text-center shadow-card border border-border">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-display text-xl font-bold text-primary">{s.value}</div>
              <div className="text-[10px] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Video Reviews */}
      <motion.section {...fadeLeft} className="mb-6">
        <div className="px-4 mb-3">
          <h2 className="font-display text-lg font-bold mb-1">Video Reviews</h2>
          <p className="text-xs text-muted-foreground">Hear from our happy customers</p>
        </div>
        <InfiniteVideoReviews reviews={videoReviews} />
      </motion.section>

      {/* Testimonials */}
      <motion.section {...fadeRight} className="mb-6">
        <div className="px-4 mb-3">
          <h2 className="font-display text-lg font-bold">What Our Clients Say</h2>
        </div>
        <InfiniteTestimonials testimonials={testimonials} />
      </motion.section>

      {/* Google Map */}
      <motion.section {...fadeUp} className="px-4 mb-6">
        <div className="rounded-xl overflow-hidden border border-border shadow-card">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8095498099858!2d80.2402!3d13.0389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzIwLjAiTiA4MMKwMTQnMjQuNyJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Samson Kitchen Location"
          />
        </div>
        <div className="mt-3">
          <h3 className="font-display font-bold text-sm">TN Catering</h3>
          <div className="space-y-1 mt-2">
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <MapPin size={12} className="text-primary" /> 123, Anna Salai, Chennai, Tamil Nadu – 600002
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Phone size={12} className="text-primary" /> +91 98765 43210
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Mail size={12} className="text-primary" /> info@tncatering.com
            </p>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="px-4 py-4 text-center border-t border-border">
        <p className="text-[10px] text-muted-foreground">© 2026 TN Catering. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
