import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Profile = () => (
  <div className="px-4 py-6">
    <div className="flex flex-col items-center mb-6">
      <div className="w-20 h-20 rounded-full bg-gradient-gold text-primary-foreground font-display font-bold text-2xl flex items-center justify-center mb-3">
        SK
      </div>
      <h1 className="font-display text-xl font-bold">Samson Kitchen</h1>
      <p className="text-xs text-muted-foreground">Premium Catering Services</p>
    </div>

    <div className="space-y-3">
      <a href="tel:+919876543210" className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-card border border-border">
        <Phone size={18} className="text-primary" />
        <div>
          <p className="text-sm font-semibold">Call Us</p>
          <p className="text-xs text-muted-foreground">+91 98765 43210</p>
        </div>
      </a>
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-card border border-border">
        <MessageCircle size={18} className="text-primary" />
        <div>
          <p className="text-sm font-semibold">WhatsApp</p>
          <p className="text-xs text-muted-foreground">Chat with us</p>
        </div>
      </a>
      <a href="mailto:info@tncatering.com" className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-card border border-border">
        <Mail size={18} className="text-primary" />
        <div>
          <p className="text-sm font-semibold">Email</p>
          <p className="text-xs text-muted-foreground">info@tncatering.com</p>
        </div>
      </a>
      <div className="flex items-center gap-3 bg-card rounded-xl p-4 shadow-card border border-border">
        <MapPin size={18} className="text-primary" />
        <div>
          <p className="text-sm font-semibold">Location</p>
          <p className="text-xs text-muted-foreground">123, Anna Salai, Chennai, TN – 600002</p>
        </div>
      </div>
    </div>
  </div>
);

export default Profile;
