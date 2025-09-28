export interface EventData {
  time: string;
  status: 'completed' | 'live' | 'upcoming';
  eventName: string;
  venue: string;
  organizer: string;
  category: 'culture' | 'exhibitions' | 'sports' | 'music' | 'food' | 'workshops' | 'adventure';
  description?: string;
  id: string;
}

export const realScheduleData: Record<number, EventData[]> = {
  1: [
    {
      id: 'day1-1',
      time: '04:00 PM',
      status: 'completed',
      eventName: 'Opening Ceremony',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'TaFMA',
      category: 'culture',
      description: 'Grand inauguration of the 25th Hornbill Festival with traditional rituals and performances.'
    },
    {
      id: 'day1-2',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of Handloom & Handicrafts',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Industries of Commerce',
      category: 'exhibitions'
    },
    {
      id: 'day1-3',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of CraftScape - The Naga Craft Portfolio',
      venue: 'Museum, Naga Heritage Village Kisama',
      organizer: 'Tribal Weaves',
      category: 'exhibitions'
    },
    {
      id: 'day1-4',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of Horti Scape',
      venue: 'Hortiscape, Naga Heritage Village Kisama',
      organizer: 'Horti Dept.',
      category: 'exhibitions'
    },
    {
      id: 'day1-5',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Exhibition of Tribal Art & Craft',
      venue: 'Naga Heritage Village Kisama',
      organizer: 'Tribal Affairs Dept.',
      category: 'exhibitions'
    },
    {
      id: 'day1-6',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of MYKI FEST',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Women Resource Development',
      category: 'culture'
    },
    {
      id: 'day1-7',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of Agri Products',
      venue: 'Organic Pavilion, Naga Heritage Village Kisama',
      organizer: 'Agri Dept.',
      category: 'exhibitions'
    },
    {
      id: 'day1-8',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Inauguration of Honey Hub',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'NBHM',
      category: 'exhibitions'
    },
    {
      id: 'day1-9',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Artist Corner Launches',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day1-10',
      time: '09:00 AM - 03:00 PM',
      status: 'completed',
      eventName: 'Exhibition-cum-Sale of AH Products',
      venue: 'Pony Farm, Kigwema',
      organizer: 'AH & Veterinary',
      category: 'exhibitions'
    },
    {
      id: 'day1-11',
      time: '10:00 AM onwards',
      status: 'completed',
      eventName: 'Kids Carnival',
      venue: 'Childrens Park, Kisama',
      organizer: 'ImagiNation',
      category: 'culture'
    },
    {
      id: 'day1-12',
      time: '10:00 AM - 05:00 PM',
      status: 'completed',
      eventName: 'Hornbill International Photo Fest',
      venue: 'Museum Ground Kisama, Naga Heritage Village',
      organizer: 'DIPR & EAC',
      category: 'exhibitions'
    },
    {
      id: 'day1-13',
      time: '05:00 PM - 09:00 PM',
      status: 'completed',
      eventName: 'Night Market Launches',
      venue: 'TYO-BOC',
      organizer: 'TYO',
      category: 'culture'
    },
    {
      id: 'day1-14',
      time: '05:00 PM - 09:00 PM',
      status: 'completed',
      eventName: 'Night Carnival Launches',
      venue: 'Kohima Town',
      organizer: 'KCCI',
      category: 'culture'
    },
    {
      id: 'day1-15',
      time: '03:00 PM - 08:00 PM',
      status: 'completed',
      eventName: 'Hornbill Family Fun Fair',
      venue: 'Rcempa Jotsoma (Science College Junction)',
      organizer: 'Event Organizers',
      category: 'culture'
    }
  ],
  2: [
    {
      id: 'day2-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'live',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture',
      description: 'Traditional cultural performances by various tribes of Nagaland.'
    },
    {
      id: 'day2-2',
      time: '06:00 AM',
      status: 'completed',
      eventName: 'World War II Peace Rally',
      venue: 'Namsa HQ, Sovima Chumoukedima',
      organizer: 'Namsa',
      category: 'culture'
    },
    {
      id: 'day2-3',
      time: '11:00 AM',
      status: 'completed',
      eventName: 'World War II Peace Rally',
      venue: 'World War II Cemetery, Kohima',
      organizer: 'Namsa',
      category: 'culture'
    },
    {
      id: 'day2-4',
      time: '06:00 AM',
      status: 'completed',
      eventName: 'Dzukou Trek Begins',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day2-5',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Sale of Handloom & Handicrafts',
      venue: 'Kisama, Naga Heritage Village',
      organizer: 'Industries & Commerce',
      category: 'exhibitions'
    },
    {
      id: 'day2-6',
      time: '09:00 AM onwards',
      status: 'upcoming',
      eventName: 'Jotsoma Experience',
      venue: 'Puliebadze Jotsoma Village',
      organizer: 'Jotsoma Experience',
      category: 'culture'
    },
    {
      id: 'day2-7',
      time: '09:00 AM onwards',
      status: 'upcoming',
      eventName: 'Naga Chef Season 11',
      venue: 'Nagaland Legislator Park, Kisama',
      organizer: 'Synergy',
      category: 'food'
    },
    {
      id: 'day2-8',
      time: '09:00 AM onwards',
      status: 'upcoming',
      eventName: 'Khonoma Experience',
      venue: 'Khonoma Village',
      organizer: 'Khonoma Experience',
      category: 'culture'
    },
    {
      id: 'day2-9',
      time: '09:00 AM onwards',
      status: 'upcoming',
      eventName: 'Touphema Village Experience',
      venue: 'Starting Point Kisama Heritage Village',
      organizer: 'Touphema Tourist Village',
      category: 'culture'
    },
    {
      id: 'day2-10',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Pond Angling',
      venue: '4th NAP Camp, Thizama',
      organizer: 'Dept. of Fisheries & Aquatic Resources',
      category: 'sports'
    }
  ],
  3: [
    {
      id: 'day3-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day3-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day3-3',
      time: '09:00 AM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Exhibition-cum-sale of AH Products',
      venue: 'Pony Farm, Kigwema',
      organizer: 'AH & Veterinary',
      category: 'exhibitions'
    },
    {
      id: 'day3-4',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill International Photo Fest',
      venue: 'Museum Ground Kisama, Naga Heritage Village',
      organizer: 'DIPR & EAC',
      category: 'exhibitions'
    },
    {
      id: 'day3-5',
      time: '10:00 AM - 03:30 PM',
      status: 'upcoming',
      eventName: 'Craftscape',
      venue: 'Museum Ground, Naga Heritage Village, Kisama',
      organizer: 'Tribal Weaves',
      category: 'exhibitions'
    },
    {
      id: 'day3-6',
      time: '10:00 AM onwards',
      status: 'upcoming',
      eventName: 'Kids Carnival',
      venue: 'Childrens Park, Kisama',
      organizer: 'ImagiNation',
      category: 'culture'
    },
    {
      id: 'day3-7',
      time: '09:00 AM onwards',
      status: 'upcoming',
      eventName: 'Naga Chef Season 11',
      venue: 'Nagaland Legislator Park, Kisama',
      organizer: 'Synergy',
      category: 'food'
    }
  ],
  4: [
    {
      id: 'day4-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day4-2',
      time: '09:00 AM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Exhibition-cum-sale of AH Products',
      venue: 'Pony Farm, Kigwema',
      organizer: 'AH & Veterinary',
      category: 'exhibitions'
    },
    {
      id: 'day4-3',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill Sports Festival',
      venue: 'Regional Centre for Sports Excellence, Sovima',
      organizer: 'Sports Department',
      category: 'sports'
    },
    {
      id: 'day4-4',
      time: '10:00 AM onwards',
      status: 'upcoming',
      eventName: 'Peoples Festival, Khezhakeno',
      venue: 'Chida Resort, Khezhakeno',
      organizer: 'Chuketshe Society',
      category: 'culture'
    },
    {
      id: 'day4-5',
      time: '05:00 PM',
      status: 'upcoming',
      eventName: 'Miss Nagaland 2024',
      venue: 'RCEMPA Jotsoma',
      organizer: 'BASN',
      category: 'culture'
    },
    {
      id: 'day4-6',
      time: '05:00 PM onwards',
      status: 'upcoming',
      eventName: 'Hornbill Music Festival',
      venue: 'Kisama, Naga Heritage Village',
      organizer: 'TaFMA',
      category: 'music'
    },
    {
      id: 'day4-7',
      time: '06:00 PM onwards',
      status: 'upcoming',
      eventName: 'Hornbill Music Magic',
      venue: 'Town Hall, Dimapur',
      organizer: 'Event Organizers',
      category: 'music'
    }
  ],
  5: [
    {
      id: 'day5-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day5-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day5-3',
      time: '10:00 AM onwards',
      status: 'upcoming',
      eventName: '6th Nagaland Honey Bee Day',
      venue: '6th Mile Chumoukedima',
      organizer: 'NBHM',
      category: 'exhibitions'
    },
    {
      id: 'day5-4',
      time: 'All Day',
      status: 'upcoming',
      eventName: 'Absolute Adventure Paragliding',
      venue: 'Kapamodzu, Zhavame Village, Phek',
      organizer: 'The Majestic Kapamodzu',
      category: 'adventure'
    },
    {
      id: 'day5-5',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill International Photo Fest',
      venue: 'Museum Ground Kisama, Naga Heritage Village',
      organizer: 'DIPR & EAC',
      category: 'exhibitions'
    },
    {
      id: 'day5-6',
      time: 'All Day',
      status: 'upcoming',
      eventName: 'XSCAPE NOW - Electronic Music Experience',
      venue: 'Dzuleke, Khonoma',
      organizer: 'NERD',
      category: 'music'
    }
  ],
  6: [
    {
      id: 'day6-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day6-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day6-3',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill Sports Festival',
      venue: 'Regional Centre for Sports Excellence, Sovima',
      organizer: 'Sports Department',
      category: 'sports'
    },
    {
      id: 'day6-4',
      time: '05:00 PM onwards',
      status: 'upcoming',
      eventName: 'Hornbill Music Festival',
      venue: 'Kisama, Naga Heritage Village',
      organizer: 'TaFMA',
      category: 'music'
    },
    {
      id: 'day6-5',
      time: 'All Day',
      status: 'upcoming',
      eventName: 'Hornbill Extension Zunheboto',
      venue: 'Zunheboto',
      organizer: 'Sumi Youth Organisation',
      category: 'culture'
    }
  ],
  7: [
    {
      id: 'day7-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show NEZCC Day',
      venue: 'North East Zone Cultural Centre',
      organizer: 'NEZCC',
      category: 'culture'
    },
    {
      id: 'day7-2',
      time: '09:00 AM',
      status: 'upcoming',
      eventName: '6th Nagaland Hornbill Angling Festival',
      venue: 'Mangsungtchu, Ashaa Village',
      organizer: 'Dept of Fisheries & Aquatic Resources',
      category: 'sports'
    },
    {
      id: 'day7-3',
      time: '10:00 AM',
      status: 'upcoming',
      eventName: 'State Level Log Cutting Competition',
      venue: 'NSF Solidarity Park, Kohima',
      organizer: 'Tribal Affairs Dept.',
      category: 'sports'
    },
    {
      id: 'day7-4',
      time: 'All Day',
      status: 'upcoming',
      eventName: 'Hornbill Esports Championship Season 1',
      venue: 'Indira Gandhi Stadium, Kohima',
      organizer: 'Dept Youth Resources & Sports',
      category: 'sports'
    },
    {
      id: 'day7-5',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: '10th Loinloom Festival',
      venue: 'Weavers Place, Diezephe',
      organizer: 'Exotic Echo Society',
      category: 'exhibitions'
    },
    {
      id: 'day7-6',
      time: 'All Day',
      status: 'upcoming',
      eventName: '6th Hornbill Darts Masters 2024',
      venue: 'Nagaland Olympic Association Office Complex, Kohima',
      organizer: 'Fun Tree Crew',
      category: 'sports'
    },
    {
      id: 'day7-7',
      time: '11:00 AM',
      status: 'upcoming',
      eventName: 'State Level Spear Throw Competition',
      venue: 'NSF Solidarity Park, Kohima',
      organizer: 'Tribal Affairs Dept.',
      category: 'sports'
    },
    {
      id: 'day7-8',
      time: '12:00 Noon - 01:00 PM',
      status: 'upcoming',
      eventName: 'Blowing of Horn & Yelling Competition',
      venue: 'Kisama Naga Heritage Village',
      organizer: 'Tribal Vision',
      category: 'culture'
    },
    {
      id: 'day7-9',
      time: '12:00 Noon - 09:00 PM',
      status: 'upcoming',
      eventName: 'Bamboo Carnival',
      venue: '6th Mile Sovima, Chumoukedima',
      organizer: 'NBDA',
      category: 'exhibitions'
    },
    {
      id: 'day7-10',
      time: '03:00 PM',
      status: 'upcoming',
      eventName: 'State Level Folk Dance Festival',
      venue: 'NSF Solidarity Park, Kohima',
      organizer: 'Tribal Affairs Dept.',
      category: 'culture'
    }
  ],
  8: [
    {
      id: 'day8-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day8-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day8-3',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill Sports Festival',
      venue: 'Regional Centre for Sports Excellence, Sovima',
      organizer: 'Sports Department',
      category: 'sports'
    },
    {
      id: 'day8-4',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill International Photo Fest',
      venue: 'Museum Ground Kisama, Naga Heritage Village',
      organizer: 'DIPR & EAC',
      category: 'exhibitions'
    }
  ],
  9: [
    {
      id: 'day9-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture'
    },
    {
      id: 'day9-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day9-3',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill Sports Festival',
      venue: 'Regional Centre for Sports Excellence, Sovima',
      organizer: 'Sports Department',
      category: 'sports'
    },
    {
      id: 'day9-4',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Hornbill International Photo Fest',
      venue: 'Museum Ground Kisama, Naga Heritage Village',
      organizer: 'DIPR & EAC',
      category: 'exhibitions'
    }
  ],
  10: [
    {
      id: 'day10-1',
      time: '10:00 AM - 12:00 PM & 01:00 PM - 03:00 PM',
      status: 'upcoming',
      eventName: 'Cultural Show - Grand Finale',
      venue: 'Naga Heritage Village, Kisama',
      organizer: 'Art & Culture',
      category: 'culture',
      description: 'Grand finale with all tribes performing together and official closing of the 25th Hornbill Festival.'
    },
    {
      id: 'day10-2',
      time: '06:00 AM',
      status: 'upcoming',
      eventName: 'Final Dzukou Trek',
      venue: 'Registration at Reception/Information desk Kisama',
      organizer: 'SAYO',
      category: 'adventure'
    },
    {
      id: 'day10-3',
      time: '10:00 AM - 05:00 PM',
      status: 'upcoming',
      eventName: 'Final Sports Championships',
      venue: 'Regional Centre for Sports Excellence, Sovima',
      organizer: 'Sports Department',
      category: 'sports'
    },
    {
      id: 'day10-4',
      time: '06:00 PM - 08:00 PM',
      status: 'upcoming',
      eventName: 'Closing Ceremony',
      venue: 'Main Stage, Kisama',
      organizer: 'Festival Committee',
      category: 'culture',
      description: 'Official closing ceremony of the 25th Hornbill Festival with all tribes participating.'
    }
  ]
};

export const categories = [
  'all',
  'culture',
  'sports', 
  'exhibitions',
  'music',
  'food',
  'adventure',
  'workshops'
] as const;

export type CategoryType = typeof categories[number];