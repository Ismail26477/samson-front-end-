import { Phone, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logoImg from '@/assets/logo-original.png';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-gradient-gold text-primary-foreground px-4 py-3 flex items-center justify-between shadow-gold">
      <div className="flex items-center">
        <img src={logoImg} alt="Samson Kitchen" className="h-14 w-40 object-contain brightness-0 invert" />
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/notifications')} className="p-1.5 relative">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <a href="tel:+919876543210" className="p-1.5">
          <Phone size={22} />
        </a>
      </div>
    </header>
  );
};

export default Header;
