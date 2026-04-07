import { useState } from 'react';
import { Bell, Check, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Notification {
  id: string;
  message: string;
  date: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: '1', message: "Raj Patel's Corporate event is tomorrow", date: '2026-03-27', read: false },
  { id: '2', message: 'New order from Priya Sharma confirmed', date: '2026-03-26', read: false },
  { id: '3', message: '🎉 Special 20% off on weekend catering!', date: '2026-03-25', read: false },
  { id: '4', message: 'Your wedding package inquiry has been received', date: '2026-03-24', read: true },
  { id: '5', message: '🍽️ New menu items added — check them out!', date: '2026-03-23', read: true },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="px-4 pt-4 pb-2 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1.5 text-foreground">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-2xl font-bold font-serif text-foreground flex-1">Notifications</h1>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Check size={16} />
            Mark all read
          </button>
        )}
      </div>

      <div className="px-4 mt-2 space-y-3">
        {notifications.map(n => (
          <button
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-colors ${
              n.read
                ? 'bg-card border-border'
                : 'bg-card border-primary/30 shadow-sm'
            }`}
          >
            <Bell size={20} className={n.read ? 'text-muted-foreground mt-0.5' : 'text-primary mt-0.5'} />
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${n.read ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                {n.message}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{n.date}</p>
            </div>
            {!n.read && <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />}
          </button>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Bell size={40} className="mx-auto mb-3 opacity-40" />
            <p>No notifications yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
