import dzukouValley from '@/assets/dzukou.jpeg';
import khonomaVillage from '@/assets/khonoma.jpeg';
import kohimaCemetery from '@/assets/war.jpg';
import kisamaHeritage from '@/assets/kisama.png';
import tuophemaVillage from '@/assets/tuophema.jpeg';
import monDistrict from '@/assets/mon.jpg';
import mokokchung from '@/assets/mokokchung.jpg';
import wokha from '@/assets/wokha.jpeg';
import longwaVillage from '@/assets/longwa-village.jpg';

export interface PlaceData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  fullDescription: string[];
  location: string;
  distanceFromKohima: string;
  bestTimeToVisit: string;
  category: string;
  recommendedDuration: string;
  highlights: string[];
  thingsToDo: string[];
  culturalSignificance: string;
  stayOptions: Array<{
    name: string;
    type: 'Budget' | 'Mid-range' | 'Premium' | 'Homestay';
    price: string;
    rating: number;
    features: string[];
  }>;
  localExperiences: string[];
  howToReach: {
    road: string;
    bus: string;
    airport: string;
    fromKisama: string;
  };
  image: string;
  gallery: string[];
}

export const placesData: PlaceData[] = [
  {
    id: 'kisama-heritage-village',
    name: 'Kisama Heritage Village',
    tagline: 'Heart of Hornbill Festival',
    description: 'Main venue of the Hornbill Festival, showcasing traditional Naga culture and tribal heritage from all 16 tribes.',
    fullDescription: [
      'Kisama Heritage Village serves as the cultural epicenter of Nagaland, especially during the renowned Hornbill Festival. This sprawling complex beautifully preserves and showcases the rich heritage of all 16 Naga tribes in one magnificent location.',
      'The village features authentic traditional huts called morungs, each representing different tribal communities. Visitors can witness live cultural performances, traditional crafts being made, and experience the vibrant tribal lifestyle that has been preserved for centuries.',
      'During the Hornbill Festival, Kisama transforms into a living museum where ancient traditions meet contemporary celebrations, making it a must-visit destination for anyone seeking to understand Naga culture.'
    ],
    location: '12 km from Kohima',
    distanceFromKohima: '12 km (20-minute drive)',
    bestTimeToVisit: 'December (Festival season) & October-March',
    category: 'culture',
    recommendedDuration: '2-3 days',
    highlights: ['Festival venue', 'Cultural performances', 'Traditional huts', 'Handicrafts', 'Tribal morungs'],
    thingsToDo: [
      'Attend Hornbill Festival events',
      'Watch traditional dance performances',
      'Visit tribal morungs and museums',
      'Shop for authentic handicrafts',
      'Experience traditional Naga cuisine',
      'Participate in cultural workshops'
    ],
    culturalSignificance: 'Central hub of Naga culture, preserving and promoting tribal traditions during the festival.',
    stayOptions: [
      {
        name: 'Festival Camps',
        type: 'Budget',
        price: '₹800-1200/night',
        rating: 4.0,
        features: ['Basic amenities', 'Festival proximity', 'Cultural atmosphere']
      },
      {
        name: 'Kisama Lodge',
        type: 'Mid-range',
        price: '₹2500-3500/night',
        rating: 4.3,
        features: ['Modern amenities', 'Cultural decor', 'Festival packages']
      },
      {
        name: 'Heritage Resort Kisama',
        type: 'Premium',
        price: '₹5000-7000/night',
        rating: 4.7,
        features: ['Luxury accommodation', 'Spa services', 'Cultural programs']
      }
    ],
    localExperiences: [
      'Traditional Naga cooking classes',
      'Bamboo craft workshops',
      'Tribal storytelling sessions',
      'Traditional weaving demonstrations',
      'Folk music and dance lessons'
    ],
    howToReach: {
      road: 'Well-connected by road from Kohima (12 km)',
      bus: 'Regular buses from Kohima Bus Station',
      airport: 'Dimapur Airport (75 km), then taxi/bus to Kisama',
      fromKisama: 'You are already at the festival venue!'
    },
    image: kisamaHeritage,
    gallery: [kisamaHeritage, khonomaVillage, tuophemaVillage]
  },
  {
    id: 'kohima-war-cemetery',
    name: 'Kohima War Cemetery',
    tagline: 'Historic Memorial of Valor',
    description: 'World War II memorial commemorating the Battle of Kohima, one of the most significant battles in the Burma Campaign.',
    fullDescription: [
      'The Kohima War Cemetery stands as a solemn reminder of one of the most decisive battles of World War II in the Asian theater. The Battle of Kohima, fought in 1944, was crucial in stopping the Japanese advance into India.',
      'This beautifully maintained cemetery honors the Commonwealth soldiers who gave their lives during the battle. The inscriptions and memorials tell stories of courage and sacrifice that shaped the course of history.',
      'The cemetery offers a peaceful environment for reflection, surrounded by well-manicured gardens and offering panoramic views of the surrounding hills.'
    ],
    location: 'Kohima City Center',
    distanceFromKohima: '2 km from city center',
    bestTimeToVisit: 'October to March',
    category: 'heritage',
    recommendedDuration: '2-3 hours',
    highlights: ['WWII memorial', 'Historical significance', 'Peaceful gardens', 'City views', 'War artifacts'],
    thingsToDo: [
      'Pay respects at war memorials',
      'Learn about WWII history',
      'Walk through memorial gardens',
      'Photography (respectful)',
      'Visit museum nearby',
      'Read historical inscriptions'
    ],
    culturalSignificance: 'Memorial site of the pivotal Battle of Kohima that changed the course of WWII in Asia.',
    stayOptions: [
      {
        name: 'Hotel Japfu',
        type: 'Mid-range',
        price: '₹3000-4000/night',
        rating: 4.2,
        features: ['City center location', 'Historical proximity', 'Modern amenities']
      },
      {
        name: 'Kohima Guest House',
        type: 'Budget',
        price: '₹1500-2000/night',
        rating: 3.8,
        features: ['Budget-friendly', 'Local atmosphere', 'Walking distance to cemetery']
      }
    ],
    localExperiences: [
      'Historical walking tours',
      'WWII museum visits',
      'Local Angami cultural experiences',
      'Traditional market visits'
    ],
    howToReach: {
      road: 'Central Kohima, easily accessible by road',
      bus: 'Local buses to Kohima city center',
      airport: 'Dimapur Airport (73 km), taxi to Kohima',
      fromKisama: '12 km drive to Kohima city center'
    },
    image: kohimaCemetery,
    gallery: [kohimaCemetery, kisamaHeritage]
  },
  {
    id: 'khonoma-village',
    name: 'Khonoma Village',
    tagline: 'Asia\'s First Green Village',
    description: 'Asia\'s first green village known for its eco-tourism initiatives and preservation of Angami tribe culture.',
    fullDescription: [
      'Khonoma Village holds the distinction of being Asia\'s first \'Green Village\', a pioneering example of community-based conservation and sustainable tourism. This Angami village has successfully transformed from a hunting community to a conservation-focused society.',
      'The village is renowned for its terraced cultivation, traditional architecture, and rich biodiversity. The Khonoma Nature Conservation and Tragopan Sanctuary, managed by the villagers themselves, is home to the endangered Blyth\'s tragopan and numerous other species.',
      'Visitors can experience authentic rural life, participate in organic farming, and learn about traditional Angami culture while contributing to the village\'s conservation efforts.'
    ],
    location: '20 km from Kohima',
    distanceFromKohima: '20 km (45-minute drive through scenic hills)',
    bestTimeToVisit: 'October to April',
    category: 'nature',
    recommendedDuration: '1-2 days',
    highlights: ['Green village concept', 'Eco-tourism', 'Tragopan sanctuary', 'Terraced farming', 'Angami culture'],
    thingsToDo: [
      'Nature conservation walks',
      'Bird watching (Tragopan sanctuary)',
      'Organic farming experiences',
      'Traditional Angami cultural tours',
      'Village lifestyle immersion',
      'Terrace farming photography'
    ],
    culturalSignificance: 'Model village showcasing successful community conservation and sustainable eco-tourism practices.',
    stayOptions: [
      {
        name: 'Khonoma Eco Homestay',
        type: 'Homestay',
        price: '₹1500-2000/night',
        rating: 4.5,
        features: ['Family experience', 'Local meals', 'Eco-friendly', 'Cultural immersion']
      },
      {
        name: 'Green Village Resort',
        type: 'Mid-range',
        price: '₹3000-4000/night',
        rating: 4.2,
        features: ['Sustainable practices', 'Nature views', 'Organic food']
      }
    ],
    localExperiences: [
      'Traditional Angami cooking with families',
      'Organic farming and harvesting',
      'Bird watching expeditions',
      'Traditional weaving workshops',
      'Village conservation project participation'
    ],
    howToReach: {
      road: '20 km from Kohima via scenic mountain roads',
      bus: 'Local transport from Kohima (limited)',
      airport: 'Dimapur Airport (95 km), taxi via Kohima',
      fromKisama: '32 km drive via Kohima'
    },
    image: khonomaVillage,
    gallery: [khonomaVillage, dzukouValley, kisamaHeritage]
  },
  {
    id: 'dzukou-valley',
    name: 'Dzükou Valley',
    tagline: 'Valley of Flowers of Northeast',
    description: 'Spectacular valley known for its pristine beauty, seasonal flowers, and excellent trekking opportunities.',
    fullDescription: [
      'Dzükou Valley, often called the \'Valley of Flowers of the Northeast\', is a breathtaking high-altitude valley situated on the border of Nagaland and Manipur. This pristine valley is renowned for its rolling hills, seasonal flowers, and untouched natural beauty.',
      'During the blooming season (June-September), the valley transforms into a carpet of flowers, particularly the endemic Dzükou lily. The valley offers some of the most spectacular trekking experiences in Northeast India with its gentle slopes and panoramic views.',
      'The valley remains largely untouched by commercialization, offering visitors a pure wilderness experience with crystal-clear streams, diverse flora and fauna, and stunning landscapes that change with the seasons.'
    ],
    location: '30 km from Kohima',
    distanceFromKohima: '30 km to base + 2-hour trek',
    bestTimeToVisit: 'June-September (flowers) & October-March (clear views)',
    category: 'nature',
    recommendedDuration: '2-3 days',
    highlights: ['Valley of flowers', 'Trekking trails', 'Camping', 'Photography', 'Pristine nature'],
    thingsToDo: [
      'Multi-day trekking expeditions',
      'Camping under the stars',
      'Flower photography (seasonal)',
      'Stream fishing',
      'Nature meditation and yoga',
      'Wildlife spotting'
    ],
    culturalSignificance: 'Sacred valley considered pristine and untouched, representing the natural heritage of Nagaland.',
    stayOptions: [
      {
        name: 'Valley Camping',
        type: 'Budget',
        price: '₹500-800/night',
        rating: 4.0,
        features: ['Tent accommodation', 'Basic facilities', 'Nature experience']
      },
      {
        name: 'Base Camp Lodge',
        type: 'Budget',
        price: '₹1200-1800/night',
        rating: 3.9,
        features: ['Trekker facilities', 'Shared accommodation', 'Meal arrangements']
      }
    ],
    localExperiences: [
      'Guided trekking with local experts',
      'Camping and outdoor survival skills',
      'Photography workshops in nature',
      'Traditional outdoor cooking'
    ],
    howToReach: {
      road: '30 km from Kohima to Viswema, then 2-hour trek',
      bus: 'Shared taxis to Viswema village',
      airport: 'Dimapur Airport (100 km), taxi to Kohima then Viswema',
      fromKisama: '42 km to Viswema base, then trek'
    },
    image: dzukouValley,
    gallery: [dzukouValley, khonomaVillage, wokha]
  }
];

export const getPlaceById = (id: string): PlaceData | undefined => {
  return placesData.find(place => place.id === id);
};