import { EventData } from '@/data/realScheduleData';

export const useCalendarIntegration = () => {
  const addToGoogleCalendar = (event: EventData, selectedDay: number) => {
    const eventDate = new Date(2024, 11, selectedDay); // December 2024
    const [startTime] = event.time.split(' - ');
    
    // Parse time
    const timeMatch = startTime.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = parseInt(timeMatch[2]);
      const meridiem = timeMatch[3].toUpperCase();
      
      if (meridiem === 'PM' && hours !== 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
      
      eventDate.setHours(hours, minutes, 0, 0);
    }

    const endDate = new Date(eventDate.getTime() + 2 * 60 * 60 * 1000); // Add 2 hours

    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[:-]|\.\d{3}/g, '');
    };

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.eventName,
      dates: `${formatDate(eventDate)}/${formatDate(endDate)}`,
      details: event.description || `${event.eventName} organized by ${event.organizer}`,
      location: event.venue,
      ctz: 'Asia/Kolkata'
    });

    const url = `https://calendar.google.com/calendar/render?${params.toString()}`;
    window.open(url, '_blank');
  };

  const addToAppleCalendar = (event: EventData, selectedDay: number) => {
    const eventDate = new Date(2024, 11, selectedDay);
    const [startTime] = event.time.split(' - ');
    
    const timeMatch = startTime.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = parseInt(timeMatch[2]);
      const meridiem = timeMatch[3].toUpperCase();
      
      if (meridiem === 'PM' && hours !== 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
      
      eventDate.setHours(hours, minutes, 0, 0);
    }

    const endDate = new Date(eventDate.getTime() + 2 * 60 * 60 * 1000);

    const formatICSDate = (date: Date) => {
      return date.toISOString().replace(/[:-]|\.\d{3}/g, '');
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Hornbill Festival//Schedule//EN
BEGIN:VEVENT
DTSTART:${formatICSDate(eventDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:${event.eventName}
DESCRIPTION:${event.description || `${event.eventName} organized by ${event.organizer}`}
LOCATION:${event.venue}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${event.eventName.replace(/[^a-z0-9]/gi, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return {
    addToGoogleCalendar,
    addToAppleCalendar
  };
};