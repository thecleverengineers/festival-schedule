import React, { useState, useEffect, useRef } from 'react';
import Navigation from '@/components/Navigation';
import ScheduleEventCard from '@/components/ScheduleEventCard';
import ScheduleLoadingSkeleton from '@/components/ScheduleLoadingSkeleton';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { realScheduleData } from '@/data/realScheduleData';
import heroBanner from "../assets/hero-banner2.jpg";

const Schedule = () => {
  const [selectedDay, setSelectedDay] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation<HTMLDivElement>();
  const { elementRef: filtersRef, isVisible: filtersVisible } = useScrollAnimation<HTMLDivElement>();
  const { elementRef: scheduleRef, isVisible: scheduleVisible } = useScrollAnimation<HTMLDivElement>();

  // Simulate loading when changing days
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedDay]);

  // Scroll to active tab when selectedDay changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeButton = scrollContainerRef.current.querySelector(`[data-day="${selectedDay}"]`) as HTMLElement;
      if (activeButton) {
        activeButton.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'start'
        });
      }
    }
  }, [selectedDay]);

  const days = [
    { id: 1, date: 'Dec 1, 2024', day: 'Day 1' },
    { id: 2, date: 'Dec 2, 2024', day: 'Day 2' },
    { id: 3, date: 'Dec 3, 2024', day: 'Day 3' },
    { id: 4, date: 'Dec 4, 2024', day: 'Day 4' },
    { id: 5, date: 'Dec 5, 2024', day: 'Day 5' },
    { id: 6, date: 'Dec 6, 2024', day: 'Day 6' },
    { id: 7, date: 'Dec 7, 2024', day: 'Day 7' },
    { id: 8, date: 'Dec 8, 2024', day: 'Day 8' },
    { id: 9, date: 'Dec 9, 2024', day: 'Day 9' },
    { id: 10, date: 'Dec 10, 2024', day: 'Day 10' }
  ];

  // Convert real schedule data to match the component format
  const convertToScheduleFormat = () => {
    const converted: any = {};
    
    Object.keys(realScheduleData).forEach((dayKey) => {
      const dayNum = parseInt(dayKey);
      const events = realScheduleData[dayNum] || [];
      
      converted[dayNum] = events.map((event, index) => ({
        id: event.id,
        time: event.time,
        title: event.eventName,
        venue: event.venue,
        agency: event.organizer,
        type: event.category,
        status: event.status,
        featured: index < 2 || event.eventName.includes('Opening') || event.eventName.includes('Closing') || event.eventName.includes('Cultural Show')
      }));
    });
    
    return converted;
  };

  const scheduleData = convertToScheduleFormat();

  const handleDaySelect = (dayId: number) => {
    setSelectedDay(dayId);
    // Smooth scroll to schedule section
    if (scheduleRef.current) {
      scheduleRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest' 
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'completed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'upcoming': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'music': return 'bg-pink-500/20 text-pink-400';
      case 'culture': return 'bg-purple-500/20 text-purple-400';
      case 'workshops': return 'bg-orange-500/20 text-orange-400';
      case 'sports': return 'bg-yellow-500/20 text-yellow-400';
      case 'food': return 'bg-green-500/20 text-green-400';
      case 'exhibitions': return 'bg-teal-500/20 text-teal-400';
      case 'adventure': return 'bg-indigo-500/20 text-indigo-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pb-16 pt-4 sm:pb-20 px-0 sm:px-4 lg:px-6">
        <div className="container mx-auto max-w-7xl">
          {/* Hero Section */}
          <div 
            ref={heroRef}
            className={`relative rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 text-center mb-6 sm:mb-8 lg:mb-12 transition-all duration-300 ${
              heroVisible 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-4 scale-98'
            }`}
          >
            {/* Background image with overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center rounded-xl"
              style={{ backgroundImage: `url(${heroBanner})` }}
            />
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10">
              <h1 className="font-bold mb-3 sm:mb-4 lg:mb-6 text-white" style={{ fontSize: 'clamp(1.75rem, 6vw, 4rem)' }}>
                Festival Schedule
              </h1>
              <p className="text-white/80 mb-4 sm:mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed px-1 sm:px-2" style={{ fontSize: 'clamp(0.9rem, 3vw, 1.25rem)' }}>
                Experience the complete festival program with cultural performances, traditional ceremonies, and modern celebrations
              </p>
              
              {/* Stats cards - mobile-optimized grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
                <div className="bg-muted/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-border hover:bg-muted/80 transition-all duration-200 min-h-[70px] sm:min-h-[80px] flex flex-col items-center justify-center">
                  <div className="text-xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2 text-foreground">📅</div>
                  <div className="text-sm sm:text-base lg:text-lg font-semibold text-foreground">10 Days</div>
                  <div className="text-xs sm:text-sm text-gray-300">of Culture</div>
                </div>
                <div className="bg-muted/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-border hover:bg-muted/80 transition-all duration-200 min-h-[70px] sm:min-h-[80px] flex flex-col items-center justify-center">
                  <div className="text-xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2 text-foreground">🎭</div>
                  <div className="text-sm sm:text-base lg:text-lg font-semibold text-foreground">100+ Events</div>
                  <div className="text-xs sm:text-sm text-gray-300">& Performances</div>
                </div>
                <div className="bg-muted/50 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 border border-border hover:bg-muted/80 transition-all duration-200 min-h-[70px] sm:min-h-[80px] flex flex-col items-center justify-center">
                  <div className="text-xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2 text-foreground">🌟</div>
                  <div className="text-sm sm:text-base lg:text-lg font-semibold text-foreground">Traditional & Modern</div>
                  <div className="text-xs sm:text-sm text-gray-300">Heritage</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-Optimized Day Filter */}
          <div 
            ref={filtersRef}
            className={`mb-6 sm:mb-8 lg:mb-12 transition-all duration-300 ${
              filtersVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
          >
            {/* Mobile: Horizontal scroll with touch-friendly buttons */}
            <div className="sm:hidden">
              <div ref={scrollContainerRef} className="flex gap-2 overflow-x-auto pb-2 px-2 scrollbar-hide w-full">
                {days.map((day, index) => (
                  <button
                    key={day.id}
                    data-day={day.id}
                    onClick={() => handleDaySelect(day.id)}
                    className={`flex-shrink-0 px-3 py-2 rounded-lg font-medium transition-all duration-200 min-w-[75px] text-sm ${
                      selectedDay === day.id
                        ? 'bg-gradient-tribal text-primary-foreground shadow-tribal'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-border'
                    } ${filtersVisible ? 'animate-fade-in' : ''}`}
                    style={{
                      animationDelay: filtersVisible ? `${index * 20}ms` : '0ms'
                    }}
                  >
                    {day.day}
                  </button>
                ))}
              </div>
            </div>

            {/* Tablet & Desktop: Responsive grid layout */}
            <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto">
              {days.map((day, index) => (
                <button
                  key={day.id}
                  onClick={() => handleDaySelect(day.id)}
                  className={`px-4 py-3 md:px-6 md:py-4 rounded-xl font-medium transition-all duration-200 min-h-[60px] md:min-h-[70px] ${
                    selectedDay === day.id
                      ? 'bg-gradient-tribal text-primary-foreground shadow-tribal'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-border'
                  } ${filtersVisible ? 'animate-fade-in' : ''}`}
                  style={{
                    animationDelay: filtersVisible ? `${index * 30}ms` : '0ms'
                  }}
                >
                  <div className="text-sm md:text-base font-semibold">{day.day}</div>
                  <div className="text-xs md:text-sm opacity-75 mt-1">{day.date}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Schedule Grid */}
          <div 
            ref={scheduleRef}
            className={`transition-all duration-400 ${
              scheduleVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Day Header - Responsive typography */}
            <div className="mb-6 sm:mb-8 text-center px-2">
              <h2 className="font-bold text-foreground mb-2" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
                {days.find(d => d.id === selectedDay)?.day} Events
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                {days.find(d => d.id === selectedDay)?.date}
              </p>
            </div>

            {isLoading ? (
              <ScheduleLoadingSkeleton />
            ) : scheduleData[selectedDay as keyof typeof scheduleData]?.length > 0 ? (
              <div className="space-y-4 sm:space-y-6">
                {scheduleData[selectedDay as keyof typeof scheduleData]?.map((event, index) => (
                  <ScheduleEventCard
                    key={event.id}
                    event={event}
                    index={index}
                    isVisible={scheduleVisible && !isLoading}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16 animate-fade-in px-4">
                <div className="text-6xl sm:text-8xl mb-4 sm:mb-6 animate-bounce">🎭</div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
                  No Events Scheduled
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto mb-4 sm:mb-6 leading-relaxed">
                  No events are currently scheduled for {days.find(d => d.id === selectedDay)?.day}.
                  Check back later or explore other days!
                </p>
                <button
                  onClick={() => handleDaySelect(1)}
                  className="px-6 py-3 bg-gradient-tribal text-primary-foreground rounded-xl font-medium hover:shadow-tribal transition-all duration-300 hover:scale-105 min-h-[44px] text-sm sm:text-base"
                >
                  View Day 1 Events
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Schedule;