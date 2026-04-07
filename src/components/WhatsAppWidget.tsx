import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    const text = encodeURIComponent(message || 'Hi, I would like to know more about your catering services.');
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
    setOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-20 right-4 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-card rounded-2xl shadow-xl p-4 mb-3 w-72 border border-border"
          >
            <div className="bg-gradient-gold text-primary-foreground rounded-xl p-3 mb-3">
              <p className="font-semibold text-sm">Samson Kitchen</p>
              <p className="text-xs opacity-90">Typically replies within minutes</p>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full border border-border rounded-lg p-2 text-sm resize-none h-20 mb-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <button
              onClick={sendMessage}
              className="w-full bg-gradient-gold text-primary-foreground rounded-lg py-2 text-sm font-semibold"
            >
              Send via WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-gradient-gold text-primary-foreground shadow-gold flex items-center justify-center hover:scale-105 transition-transform"
      >
        <MessageCircle size={26} />
      </button>
    </div>
  );
};

export default WhatsAppWidget;
