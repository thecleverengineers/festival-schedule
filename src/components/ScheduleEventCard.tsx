import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin, Star, Users, Calendar } from 'lucide-react';
import { useCalendarIntegration } from '@/hooks/useCalendarIntegration';
import { useFavorites } from '@/hooks/useFavorites';
import { useIsMobile } from '@/hooks/use-mobile';

interface ScheduleEvent {
  id: number;
  time: string;
  title: string;
  venue: string;
  agency: string;
  type: string;
  status: string;
  featured?: boolean;
}

interface ScheduleEventCardProps {
  event: ScheduleEvent;
  index: number;
  isVisible: boolean;
}

const ScheduleEventCard: React.FC<ScheduleEventCardProps> = ({ event, index, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToGoogleCalendar, addToAppleCalendar } = useCalendarIntegration();
  const { toggleFavorite, isFavorite } = useFavorites();
  const isMobile = useIsMobile();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500/20 text-red-400 border-red-500/30 shadow-red-500/20';
      case 'completed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'upcoming': return 'bg-green-500/20 text-green-400 border-green-500/30 shadow-green-500/20';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'music': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'culture': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'workshops': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'sports': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'food': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'exhibitions': return 'bg-teal-500/20 text-teal-400 border-teal-500/30';
      case 'adventure': return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleAddToCalendar = () => {
    const validCategories = ["adventure", "culture", "exhibitions", "food", "music", "sports", "workshops"];
    const eventData = {
      id: event.id.toString(),
      eventName: event.title,
      time: event.time,
      venue: event.venue,
      organizer: event.agency,
      category: (validCategories.includes(event.type) ? event.type : "culture") as "adventure" | "culture" | "exhibitions" | "food" | "music" | "sports" | "workshops",
      status: (event.status as "completed" | "live" | "upcoming") || "upcoming"
    };
    addToGoogleCalendar(eventData, 1); // Default to day 1 for now
  };

  const handleToggleFavorite = () => {
    toggleFavorite(event.id.toString());
  };

  return (
    <Card 
      className={`group cultural-card overflow-hidden transition-all duration-500 hover:shadow-tribal cursor-pointer ${
        event.featured ? 'ring-2 ring-secondary/30' : ''
      } ${event.status === 'live' ? 'shadow-tribal animate-tribal-pulse' : ''} ${
        isVisible ? 'animate-scale-in hover-scale' : 'opacity-0 scale-75'
      } ${isHovered ? 'scale-[1.02] shadow-2xl shadow-tribal/10' : ''}`}
      style={{
        animationDelay: isVisible ? `${index * 100}ms` : '0ms'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-4 sm:p-5 md:p-6 relative">
        {/* Status indicator line */}
        <div className={`absolute top-0 left-0 w-full h-1 ${
          event.status === 'live' ? 'bg-red-500' : 
          event.status === 'completed' ? 'bg-gray-500' : 'bg-green-500'
        } ${event.status === 'live' ? 'animate-pulse' : ''}`} />
        
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex-1">
            {/* Time and Status Row - Mobile-first responsive */}
            <div className="flex flex-col gap-3 mb-4">
              <div className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors">
                <Clock size={16} className="mr-2 text-secondary group-hover:text-primary transition-colors flex-shrink-0" />
                <span className="font-semibold text-sm sm:text-base text-foreground">{event.time}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm ${getStatusColor(event.status)} flex-shrink-0 transition-all duration-300 min-h-[32px] flex items-center`}>
                  {event.status === 'live' && (
                    <span className="inline-block w-2 h-2 bg-red-400 rounded-full animate-pulse mr-2" />
                  )}
                  {event.status.toUpperCase()}
                </span>
                {event.featured && (
                  <span className="flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-accent/20 text-accent border border-accent/30 flex-shrink-0 shadow-sm animate-fade-in min-h-[32px]">
                    <Star size={10} className="mr-1 fill-current" />
                    Featured
                  </span>
                )}
              </div>
            </div>
            
            {/* Event Title - Responsive typography */}
            <h3 className="mb-3 sm:mb-4 text-foreground font-bold group-hover:text-secondary transition-colors duration-300 leading-tight" style={{ fontSize: 'clamp(1.125rem, 3vw, 1.5rem)' }}>
              {event.title}
            </h3>
            
            {/* Event Details - Better mobile spacing */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start min-w-0 group/venue">
                <MapPin size={14} className="mr-3 mt-0.5 text-secondary flex-shrink-0 group-hover/venue:text-primary transition-colors" />
                <span className="font-medium text-foreground group-hover/venue:text-secondary transition-colors leading-snug">
                  {event.venue}
                </span>
              </div>
              <div className="flex items-start min-w-0 group/agency">
                <Users size={14} className="mr-3 mt-0.5 text-primary flex-shrink-0 group-hover/agency:text-secondary transition-colors" />
                <span className="text-muted-foreground group-hover/agency:text-foreground transition-colors leading-snug">
                  {event.agency}
                </span>
              </div>
              
              {/* Category Badge and Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize border shadow-sm ${getTypeColor(event.type)} flex-shrink-0 transition-all duration-300 min-h-[32px] flex items-center`}>
                  {event.type}
                </span>
                
                {/* Action Buttons - Always visible on mobile, hover on desktop */}
                <div className={`flex items-center gap-2 transition-all duration-300 ${
                  isHovered || isMobile ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  <button
                    onClick={handleToggleFavorite}
                    className={`p-2.5 rounded-lg transition-all duration-200 hover:scale-110 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                      isFavorite(event.id.toString()) 
                        ? 'text-red-400 bg-red-500/10 hover:bg-red-500/20' 
                        : 'text-muted-foreground hover:text-red-400 hover:bg-red-500/10'
                    }`}
                    aria-label="Toggle Favorite"
                  >
                    <Star size={16} className={isFavorite(event.id.toString()) ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={handleAddToCalendar}
                    className="p-2.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 hover:scale-110 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label="Add to Calendar"
                  >
                    <Calendar size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleEventCard;