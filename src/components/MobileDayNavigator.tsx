import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobileDayNavigatorProps {
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  totalDays: number;
}

const MobileDayNavigator = ({ selectedDay, setSelectedDay, totalDays }: MobileDayNavigatorProps) => {
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const scrollToDayTab = (dayIndex: number) => {
    const tabElement = document.getElementById(`day-tab-${dayIndex}`);
    if (tabElement) {
      tabElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest', 
        inline: 'center' 
      });
    }
  };

  const handleDayChange = (day: number) => {
    setSelectedDay(day);
    scrollToDayTab(day);
  };

  const goToPreviousDay = () => {
    if (selectedDay > 1) {
      handleDayChange(selectedDay - 1);
    }
  };

  const goToNextDay = () => {
    if (selectedDay < totalDays) {
      handleDayChange(selectedDay + 1);
    }
  };

  return (
    <>
      {/* Mobile Navigation Header */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-b border-border md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={goToPreviousDay}
            disabled={selectedDay <= 1}
            className={`p-2 rounded-lg transition-colors ${
              selectedDay <= 1
                ? 'text-muted-foreground/50 cursor-not-allowed'
                : 'text-primary hover:bg-primary/10'
            }`}
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">Day {selectedDay}</div>
            <div className="text-sm text-muted-foreground">Dec {selectedDay}, 2024</div>
          </div>
          
          <button
            onClick={goToNextDay}
            disabled={selectedDay >= totalDays}
            className={`p-2 rounded-lg transition-colors ${
              selectedDay >= totalDays
                ? 'text-muted-foreground/50 cursor-not-allowed'
                : 'text-primary hover:bg-primary/10'
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal scrollable day tabs */}
      <div className="bg-card/50 border-b border-border py-4 md:py-6">
        <div className="px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4 md:hidden">
            <h2 className="text-xl font-bold text-foreground">Festival Days</h2>
            <div className="text-sm text-muted-foreground">
              Swipe to navigate
            </div>
          </div>

          {/* Desktop title */}
          <div className="hidden md:block mb-6">
            <h2 className="text-2xl font-bold text-foreground">Select Day</h2>
          </div>

          {/* Day tabs */}
          <div className="flex overflow-x-auto space-x-2 pb-2 scrollbar-hide">
            {days.map((day) => (
              <button
                key={day}
                id={`day-tab-${day}`}
                onClick={() => handleDayChange(day)}
                className={`flex-shrink-0 px-4 py-3 md:px-6 md:py-4 rounded-lg font-semibold transition-all ${
                  selectedDay === day
                    ? 'bg-gradient-tribal text-primary-foreground shadow-tribal'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="text-center whitespace-nowrap">
                  <div className="text-sm md:text-lg font-bold">Day {day}</div>
                  <div className="text-xs md:text-sm opacity-80">Dec {day}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileDayNavigator;