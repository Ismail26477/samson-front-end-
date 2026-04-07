import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift } from 'lucide-react';

const SpecialOfferPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl"
          >
            <button
              onClick={() => setShow(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-card/80 flex items-center justify-center text-foreground"
            >
              <X size={18} />
            </button>

            <div className="bg-gradient-gold text-primary-foreground text-center py-8 px-6">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-card/20 flex items-center justify-center">
                <Gift size={28} />
              </div>
              <h2 className="font-display text-2xl font-bold mb-1">Special Offer!</h2>
              <p className="text-sm opacity-90">Limited time deal</p>
            </div>

            <div className="bg-card px-6 py-6 text-center">
              <h3 className="font-display text-xl font-bold mb-2">
                ✨ Wedding Season Special ✨
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Book your wedding catering before <strong>April 30th</strong> and get a{' '}
                <strong>complimentary dessert counter</strong> with 10+ varieties!
              </p>
              <div className="bg-secondary rounded-xl py-2.5 px-4 mb-5">
                <p className="text-xs text-muted-foreground">
                  🎉 Also available: Pongal Specials • Diwali Packages • Corporate Deals
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="https://wa.me/919876543210?text=I%27m%20interested%20in%20the%20Wedding%20Season%20Special%20offer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-gold text-primary-foreground rounded-full py-3 text-sm font-bold"
                >
                  Get Quote Now
                </a>
                <button
                  onClick={() => setShow(false)}
                  className="flex-1 border-2 border-border rounded-full py-3 text-sm font-semibold text-muted-foreground"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpecialOfferPopup;
