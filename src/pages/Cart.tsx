import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Trash2, Send, ChevronDown, ChevronUp, X } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

const EXTRA_DISHES = [
  'Chicken Lollipop', 'Fish Fry', 'Prawn Fry', 'Paneer Tikka', 'Gobi Manchurian',
  'Mushroom Fry', 'Egg Podimas', 'Mutton Chukka', 'Chicken Manchurian',
  'Veg Fried Rice', 'Naan', 'Garlic Bread', 'Raita', 'Gulab Jamun',
  'Ice Cream', 'Fruit Salad', 'Papad', 'Buttermilk', 'Badam Milk',
  'Jigarthanda', 'Pani Puri', 'Spring Rolls', 'Manchurian Gravy',
];

const quoteSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  phone: z.string().trim().min(10, 'Valid phone required').max(15),
  eventType: z.string().min(1, 'Select event type'),
  guests: z.string().min(1, 'Enter number of guests'),
  date: z.string().min(1, 'Select event date'),
  instructions: z.string().max(500).optional(),
});

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, totalItems, toggleDish, addCustomDish, removeCustomDish } = useCart();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', eventType: '', guests: '', date: '', instructions: '' });
  const [submitted, setSubmitted] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = () => {
    const result = quoteSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    const packageDetails = items.map(item => {
      const selectedDishes = item.selectedItems.join(', ');
      const removedDishes = item.packageItems.filter(d => !item.selectedItems.includes(d));
      const customDishes = item.customDishes.length > 0 ? item.customDishes.join(', ') : 'None';
      
      let details = `📦 *${item.name}* (x${item.quantity})`;
      details += `\n  ✅ Selected: ${selectedDishes}`;
      if (removedDishes.length > 0) {
        details += `\n  ❌ Removed: ${removedDishes.join(', ')}`;
      }
      if (item.customDishes.length > 0) {
        details += `\n  ➕ Custom Added: ${customDishes}`;
      }
      return details;
    }).join('\n\n');

    const text = encodeURIComponent(
      `🍽 *New Quote Request*\n\n👤 Name: ${form.name}\n📱 Phone: ${form.phone}\n🎉 Event: ${form.eventType}\n👥 Guests: ${form.guests}\n📅 Date: ${form.date}\n\n--- Package Details ---\n\n${packageDetails}\n\n📝 Instructions: ${form.instructions || 'None'}`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4 text-4xl">🎉</div>
        <h2 className="font-display text-xl font-bold mb-2">Quote Sent!</h2>
        <p className="text-sm text-muted-foreground mb-4">We'll get back to you within 2 hours with a detailed quotation.</p>
        <button onClick={() => setSubmitted(false)} className="bg-gradient-gold text-primary-foreground px-6 py-2.5 rounded-full text-sm font-bold">
          Back to Home
        </button>
      </div>
    );
  }

  if (totalItems === 0 && !showForm) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-5xl mb-4">🛒</div>
        <h2 className="font-display text-lg font-bold mb-1">Your Quote Cart is Empty</h2>
        <p className="text-xs text-muted-foreground">Add items from our menu to request a quote</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 pb-24">
      <h1 className="font-display text-xl font-bold mb-4">Your Quote Cart</h1>

      {!showForm ? (
        <>
          <div className="space-y-4 mb-4">
            {items.map(item => {
              const isExpanded = expandedItems[item.id] ?? false;
              const availableCustomDishes = EXTRA_DISHES.filter(
                d => !item.packageItems.includes(d) && !item.customDishes.includes(d)
              );

              return (
                <div key={item.id} className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center gap-3 p-3">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold truncate">{item.name}</h3>
                      <p className="text-[10px] text-muted-foreground capitalize">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                        <Plus size={12} />
                      </button>
                      <button onClick={() => removeItem(item.id)} className="ml-1 text-destructive">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="w-full flex items-center justify-center gap-1 py-2 text-xs text-primary font-semibold border-t border-border bg-secondary/30"
                  >
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {isExpanded ? 'Hide Dishes' : `Customize Dishes (${item.selectedItems.length}/${item.packageItems.length})`}
                  </button>

                  {/* Dishes with checkboxes */}
                  {isExpanded && (
                    <div className="px-3 pb-3">
                      <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mt-2 mb-2">
                        Package Items — tap to select/remove
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {item.packageItems.map((dish, i) => {
                          const isSelected = item.selectedItems.includes(dish);
                          return (
                            <button
                              key={i}
                              onClick={() => toggleDish(item.id, dish)}
                              className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1.5 rounded-full border transition-colors ${
                                isSelected
                                  ? 'bg-primary/10 border-primary text-primary font-semibold'
                                  : 'bg-muted border-border text-muted-foreground line-through opacity-60'
                              }`}
                            >
                              {isSelected ? '✓' : '✗'} {dish}
                            </button>
                          );
                        })}
                      </div>

                      {/* Extras */}
                      {item.extras.length > 0 && (
                        <>
                          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">
                            Also Includes
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {item.extras.map((extra, i) => (
                              <span key={i} className="text-[10px] bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                                {extra}
                              </span>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Custom dishes added */}
                      {item.customDishes.length > 0 && (
                        <>
                          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">
                            ➕ Custom Added Dishes
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {item.customDishes.map((dish, i) => (
                              <span key={i} className="inline-flex items-center gap-1 text-[11px] bg-primary/10 border border-primary text-primary px-2.5 py-1 rounded-full font-semibold">
                                {dish}
                                <button onClick={() => removeCustomDish(item.id, dish)} className="hover:text-destructive">
                                  <X size={10} />
                                </button>
                              </span>
                            ))}
                          </div>
                        </>
                      )}

                      {/* Add custom dish dropdown */}
                      <div className="mt-2">
                        <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1.5">
                          Add Extra Dish
                        </p>
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              addCustomDish(item.id, e.target.value);
                              e.target.value = '';
                            }
                          }}
                          className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-xs"
                          defaultValue=""
                        >
                          <option value="" disabled>Choose a dish to add...</option>
                          {availableCustomDishes.map((dish, i) => (
                            <option key={i} value={dish}>{dish}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <button onClick={() => setShowForm(true)} className="w-full bg-gradient-gold text-primary-foreground py-3 rounded-xl font-bold text-sm shadow-gold flex items-center justify-center gap-2">
            <Send size={16} /> Request Quote ({totalItems} items)
          </button>
        </>
      ) : (
        <div className="space-y-3">
          <input placeholder="Your Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm" />
          <input placeholder="Phone Number *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm" type="tel" />
          <select value={form.eventType} onChange={e => setForm({ ...form, eventType: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm">
            <option value="">Event Type *</option>
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate</option>
            <option>Temple Event</option>
            <option>House Party</option>
          </select>
          <input placeholder="Number of Guests *" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm" type="number" />
          <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm" />
          <textarea placeholder="Special Instructions" value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })}
            className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm resize-none h-20" />
          <button onClick={handleSubmit} className="w-full bg-gradient-gold text-primary-foreground py-3 rounded-xl font-bold text-sm shadow-gold">
            Send Quote via WhatsApp
          </button>
          <button onClick={() => setShowForm(false)} className="w-full border border-border py-3 rounded-xl text-sm font-semibold text-muted-foreground">
            Back to Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
