import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, Check, ChevronDown, ChevronUp, ShoppingCart, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cateringPackages, CateringPackage } from '@/data/menuData';
import { useCart } from '@/contexts/CartContext';

const PackageCard = ({ pkg, index }: { pkg: CateringPackage; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const { items, addItem, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const cartItem = items.find(i => i.id === pkg.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addItem({ id: pkg.id, name: pkg.name, image: pkg.image, category: pkg.type, packageItems: pkg.items, extras: pkg.extras });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card"
    >
      {/* Package number badge */}
      <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-lg">
        {pkg.number}
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-3 left-4 right-12">
          <h3 className="text-white font-display font-bold text-lg leading-tight drop-shadow-lg">
            {pkg.name}
          </h3>
          <p className="text-white/80 text-xs mt-0.5 flex items-center gap-1">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            {pkg.highlight}
          </p>
        </div>
      </div>

      {/* Items preview */}
      <div className="p-4">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {pkg.items.slice(0, expanded ? pkg.items.length : 5).map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[11px] bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full"
            >
              <Check size={10} className="text-primary flex-shrink-0" />
              {item}
            </span>
          ))}
          {!expanded && pkg.items.length > 5 && (
            <button
              onClick={() => setExpanded(true)}
              className="text-[11px] text-primary font-semibold px-2.5 py-1"
            >
              +{pkg.items.length - 5} more
            </button>
          )}
        </div>

        {/* Extras */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-3"
          >
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">
              Also Includes
            </p>
            <div className="flex flex-wrap gap-1.5">
              {pkg.extras.map((extra, i) => (
                <span
                  key={i}
                  className="text-[10px] bg-accent text-accent-foreground px-2 py-0.5 rounded-full"
                >
                  {extra}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Toggle & Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[11px] text-muted-foreground flex items-center gap-0.5"
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {expanded ? 'Less' : 'View all'}
          </button>
          <div className="flex-1" />
          {quantity === 0 ? (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 bg-gradient-gold text-primary-foreground px-4 py-2 rounded-full text-xs font-bold shadow-gold"
            >
              <ShoppingCart size={14} />
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(pkg.id, quantity - 1)}
                className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center text-primary"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold w-5 text-center">{quantity}</span>
              <button
                onClick={() => updateQuantity(pkg.id, quantity + 1)}
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Menu = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'non-veg' | 'veg' | 'mixed' | 'breakfast' | 'dinner' | 'breads'>('all');

  const filtered = filter === 'all'
    ? cateringPackages
    : cateringPackages.filter(p => p.type === filter);

  return (
    <div className="pb-24 overflow-x-hidden">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="font-display text-xl font-bold">Catering Packages</h1>
          <p className="text-[11px] text-muted-foreground">Choose your perfect menu package</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 px-4 pb-4 overflow-x-auto no-scrollbar">
        {(['all', 'non-veg', 'veg', 'mixed', 'breakfast', 'dinner', 'breads'] as const).map(f => {
          const labels: Record<string, string> = {
            all: 'All Packages',
            'non-veg': '🍗 Non-Veg',
            veg: '🥬 Veg',
            mixed: '🥘 Mixed',
            breakfast: '☕ Breakfast',
            dinner: '🌙 Dinner',
            breads: '🫓 Breads',
          };
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                filter === f
                  ? 'bg-gradient-gold text-primary-foreground shadow-gold'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {labels[f]}
            </button>
          );
        })}
      </div>

      {/* Package cards */}
      <div className="px-4 space-y-4">
        <AnimatePresence mode="wait">
          {filtered.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </AnimatePresence>
      </div>

      {/* Contact footer */}
      <div className="px-4 mt-6">
        <div className="bg-secondary rounded-2xl p-4 text-center">
          <p className="text-xs text-muted-foreground mb-1">For custom packages & pricing</p>
          <a href="tel:+919787944490" className="text-sm font-bold text-primary">
            📞 9787944490 / 99949 44490
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu;
