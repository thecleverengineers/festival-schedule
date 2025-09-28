import { Clock, MapPin, Users, Tag } from 'lucide-react';

interface EventCardProps {
  time: string;
  status: 'completed' | 'live' | 'upcoming';
  eventName: string;
  venue: string;
  organizer: string;
  category: string;
  description?: string;
}

const EventCard = ({ 
  time, 
  status, 
  eventName, 
  venue, 
  organizer, 
  category, 
  description 
}: EventCardProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          badge: 'status-completed',
          icon: '✅',
          label: 'Completed'
        };
      case 'live':
        return {
          badge: 'status-live',
          icon: '🔴',
          label: 'Live'
        };
      case 'upcoming':
        return {
          badge: 'status-upcoming',
          icon: '🕐',
          label: 'Upcoming'
        };
      default:
        return {
          badge: 'status-upcoming',
          icon: '🕐',
          label: 'Upcoming'
        };
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'sports': return 'text-success';
      case 'culture': return 'text-secondary';
      case 'food': return 'text-accent';
      case 'music': return 'text-primary';
      case 'exhibitions': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const statusConfig = getStatusConfig(status);

  return (
    <div className="cultural-card group">
      <div className="p-6">
        {/* Header with time and status */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary/10 rounded-lg px-3 py-2 border border-primary/20">
              <div className="flex items-center text-primary">
                <Clock size={16} className="mr-2" />
                <span className="font-semibold text-sm">{time}</span>
              </div>
            </div>
          </div>
          <span className={`status-badge ${statusConfig.badge}`}>
            <span className="mr-1">{statusConfig.icon}</span>
            {statusConfig.label}
          </span>
        </div>

        {/* Event name */}
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {eventName}
        </h3>

        {/* Event details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-foreground/70">
            <MapPin size={16} className="mr-3 text-secondary" />
            <span className="text-sm">{venue}</span>
          </div>
          <div className="flex items-center text-foreground/70">
            <Users size={16} className="mr-3 text-accent" />
            <span className="text-sm">{organizer}</span>
          </div>
          <div className="flex items-center text-foreground/70">
            <Tag size={16} className={`mr-3 ${getCategoryColor(category)}`} />
            <span className={`text-sm font-medium ${getCategoryColor(category)}`}>
              {category}
            </span>
          </div>
        </div>

        {/* Description if provided */}
        {description && (
          <p className="text-foreground/60 text-sm leading-relaxed mb-4 bg-muted/30 rounded-lg p-3">
            {description}
          </p>
        )}

        {/* Action button */}
        <div className="flex justify-between items-center pt-3 border-t border-border/50">
          <button className="text-primary hover:text-secondary transition-colors text-sm font-medium">
            View Details
          </button>
          {status === 'live' && (
            <button className="btn-festival text-sm py-2 px-4 animate-tribal-pulse">
              Join Live
            </button>
          )}
          {status === 'upcoming' && (
            <button className="btn-tribal text-sm py-2 px-4">
              Set Reminder
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;