import { useState } from 'react';
import { Clock, MapPin, Users, Tag, Calendar, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { EventData } from '@/data/realScheduleData';
import { useCalendarIntegration } from '@/hooks/useCalendarIntegration';
import { useFavorites } from '@/hooks/useFavorites';

interface MobileEventCardProps extends EventData {
  selectedDay: number;
}

const MobileEventCard = ({ 
  id,
  time, 
  status, 
  eventName, 
  venue, 
  organizer, 
  category, 
  description,
  selectedDay
}: MobileEventCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { addToGoogleCalendar, addToAppleCalendar } = useCalendarIntegration();
  const { toggleFavorite, isFavorite } = useFavorites();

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
      case 'workshops': return 'text-purple-500';
      default: return 'text-muted-foreground';
    }
  };

  const statusConfig = getStatusConfig(status);
  const eventData = { id, time, status, eventName, venue, organizer, category, description };

  const handleCalendarAdd = (type: 'google' | 'apple') => {
    if (type === 'google') {
      addToGoogleCalendar(eventData, selectedDay);
    } else {
      addToAppleCalendar(eventData, selectedDay);
    }
  };

  return (
    <div className="cultural-card overflow-hidden">
      {/* Main Card Content */}
      <div className="p-4">
        {/* Header with time and status */}
        <div className="flex items-center justify-between mb-3">
          <div className="bg-primary/10 rounded-lg px-3 py-1.5 border border-primary/20">
            <div className="flex items-center text-primary">
              <Clock size={14} className="mr-1.5" />
              <span className="font-semibold text-sm">{time}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => toggleFavorite(id)}
              className={`p-1.5 rounded-full transition-colors ${
                isFavorite(id) ? 'text-red-500 bg-red-50' : 'text-muted-foreground hover:text-red-500'
              }`}
            >
              <Heart size={16} fill={isFavorite(id) ? 'currentColor' : 'none'} />
            </button>
            <span className={`status-badge ${statusConfig.badge}`}>
              <span className="mr-1">{statusConfig.icon}</span>
              {statusConfig.label}
            </span>
          </div>
        </div>

        {/* Event name */}
        <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">
          {eventName}
        </h3>

        {/* Basic info */}
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-foreground/70">
            <MapPin size={14} className="mr-2 text-secondary flex-shrink-0" />
            <span className="text-sm">{venue}</span>
          </div>
          <div className="flex items-center text-foreground/70">
            <Users size={14} className="mr-2 text-accent flex-shrink-0" />
            <span className="text-sm">{organizer}</span>
          </div>
          <div className="flex items-center text-foreground/70">
            <Tag size={14} className={`mr-2 ${getCategoryColor(category)} flex-shrink-0`} />
            <span className={`text-sm font-medium ${getCategoryColor(category)} capitalize`}>
              {category}
            </span>
          </div>
        </div>

        {/* Expand button for description */}
        {description && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-primary hover:text-secondary transition-colors text-sm font-medium mb-3"
          >
            <span>More details</span>
            {isExpanded ? (
              <ChevronUp size={16} className="ml-1" />
            ) : (
              <ChevronDown size={16} className="ml-1" />
            )}
          </button>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          {status === 'live' && (
            <button className="flex-1 bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-medium text-sm animate-pulse">
              Join Live
            </button>
          )}
          {status === 'upcoming' && (
            <>
              <button 
                onClick={() => handleCalendarAdd('google')}
                className="flex-1 flex items-center justify-center bg-primary text-primary-foreground px-3 py-2 rounded-lg font-medium text-sm"
              >
                <Calendar size={14} className="mr-1" />
                Add to Calendar
              </button>
            </>
          )}
          <button className="flex-1 bg-muted text-muted-foreground px-3 py-2 rounded-lg font-medium text-sm hover:bg-muted/80">
            Share
          </button>
        </div>
      </div>

      {/* Expandable description */}
      {description && isExpanded && (
        <div className="px-4 pb-4 pt-0">
          <div className="bg-muted/30 rounded-lg p-3 border-t border-border/50">
            <p className="text-foreground/70 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileEventCard;