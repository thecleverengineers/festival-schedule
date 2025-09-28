import { useState, useEffect, useRef } from 'react';

interface UseMobileScheduleGesturesProps {
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  totalDays: number;
  onRefresh?: () => void;
}

export const useMobileScheduleGestures = ({
  selectedDay,
  setSelectedDay,
  totalDays,
  onRefresh
}: UseMobileScheduleGesturesProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startX, setStartX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    // Horizontal swipe for day navigation
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0 && selectedDay < totalDays) {
        // Swipe left - next day
        setSelectedDay(selectedDay + 1);
      } else if (diffX < 0 && selectedDay > 1) {
        // Swipe right - previous day
        setSelectedDay(selectedDay - 1);
      }
    }

    // Vertical swipe for refresh (pull down)
    if (diffY < -100 && Math.abs(diffX) < 50 && window.scrollY === 0) {
      handlePullRefresh();
    }
  };

  const handlePullRefresh = async () => {
    setIsRefreshing(true);
    if (onRefresh) {
      await onRefresh();
    }
    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1500);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [selectedDay, startX, startY, totalDays]);

  return {
    containerRef,
    isRefreshing
  };
};