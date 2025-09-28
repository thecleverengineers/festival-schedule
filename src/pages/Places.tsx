import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import PlaceCard from '../components/PlaceCard';
import PhotoGallery from '../components/PhotoGallery';
import { Search, Filter, MapPin, Calendar, ArrowRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { placesData } from '../data/places';
import heroBanner from '@/assets/hero-banner.jpg';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const Places = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', 'culture', 'nature', 'heritage', 'adventure', 'food'];

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Initialize Leaflet map
  useEffect(() => {
    // Initialize the map
    const map = L.map('map').setView([25.674, 94.103], 8); // Center on Nagaland

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Define custom marker icon
    const customIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      shadowSize: [41, 41],
    });

    // Add markers for key locations
    const locations = [
      {
        coords: [25.6667, 94.1167],
        name: 'Kisama Heritage Village',
        description: 'The heart of the Hornbill Festival, showcasing Naga culture.',
        category: 'culture',
      },
      {
        coords: [25.674, 94.103],
        name: 'Kohima',
        description: 'The capital city, rich in history and WWII heritage.',
        category: 'heritage',
      },
      {
        coords: [26.3333, 94.5167],
        name: 'Mon',
        description: 'Home to the Konyak tribe, known for unique traditions.',
        category: 'culture',
      },
    ];

    locations.forEach((location) => {
      L.marker(location.coords, { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div class="popup-content">
            <h3 class="font-bold text-lg">${location.name}</h3>
            <p class="text-sm text-gray-600">${location.description}</p>
            <span class="inline-block mt-2 px-2 py-1 rounded-full text-xs capitalize ${
              location.category === 'culture'
                ? 'bg-primary/10 text-primary'
                : location.category === 'heritage'
                ? 'bg-secondary/10 text-secondary'
                : 'bg-accent/10 text-accent'
            }">${location.category}</span>
          </div>
        `);
    });

    // Cleanup on unmount
    return () => {
      map.remove();
    };
  }, []);

  const places = placesData;

  // Debug log to check data structure
  console.log('Places data:', places[0]?.stayOptions);

  const filteredPlaces = places.filter((place) => {
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    const matchesSearch =
      place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background tribal-pattern">
      <Navigation />

      {/* Enhanced Hero Section */}
      <section className="relative h-[100vh] overflow-hidden">
        <img src={heroBanner} alt="Nagaland Heritage" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

        {/* Floating Cultural Motifs */}
        <div className="floating-motifs" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl animate-fade-up">
              <div className="flex items-center mb-4">
                <Compass size={32} className="text-accent mr-3 animate-tribal-pulse" />
                <span className="text-accent/90 font-semibold text-lg">Tourist Guide</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 animate-glow">
                Discover Nagaland
              </h1>
              <p className="text-2xl text-white/90 mb-4">
                Explore the best places to visit during the Hornbill Festival
              </p>
              <p className="text-lg text-white/75 mb-8 max-w-2xl">
                From ancient tribal villages to pristine valleys, experience the cultural richness and
                natural beauty of Northeast India's heritage land.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center text-white/80 bg-black/30 rounded-lg px-4 py-2">
                  <MapPin size={20} className="mr-2 text-accent" />
                  <span>9 Unique Destinations</span>
                </div>
                <div className="flex items-center text-white/80 bg-black/30 rounded-lg px-4 py-2">
                  <Calendar size={20} className="mr-2 text-secondary" />
                  <span>Dec 1-10, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Interactive Map */}
      <section className="py-16 bg-gradient-earth">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <MapPin size={32} className="text-primary mr-3" />
              <h2 className="text-4xl font-bold text-foreground">Interactive Map of Nagaland</h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Discover key tourist destinations, tribal villages, and cultural sites. Click on pins to
              explore each location with detailed information.
            </p>
          </div>

          <div className="bg-card rounded-2xl shadow-tribal border border-border/50 overflow-hidden">
            <div
              id="map"
              className="h-[500px] relative"
              style={{ minHeight: '500px' }}
            ></div>

            {/* Map Info Bar */}
            <div className="bg-card/50 p-4 border-t border-border/50">
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
                  <span>Cultural Sites</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-secondary rounded-full mr-2"></div>
                  <span>Heritage Locations</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-accent rounded-full mr-2"></div>
                  <span>Natural Attractions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Search places..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-input focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <Filter size={20} className="text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground shadow-warm'
                        : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Places Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">9 Must-Visit Destinations</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              From ancient tribal villages preserving centuries-old traditions to pristine valleys
              untouched by time, each destination offers a unique window into Nagaland's cultural soul
              and natural splendor.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredPlaces.map((place, index) => (
              <div
                key={place.id}
                className="animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <PlaceCard
                  id={place.id}
                  name={place.name}
                  description={place.description}
                  location={place.location}
                  highlights={place.highlights}
                  culturalSignificance={place.culturalSignificance}
                  stayOptions={place.stayOptions?.map((option) => option?.name).filter(Boolean) || []}
                  image={place.image}
                  category={place.category}
                />
              </div>
            ))}
          </div>

          {filteredPlaces.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-muted/30 rounded-2xl p-12 max-w-lg mx-auto">
                <MapPin size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No destinations found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria to discover more places.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Photo Gallery */}
      <PhotoGallery />

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-tribal relative overflow-hidden">
        <div className="absolute inset-0 tribal-pattern opacity-10"></div>
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Plan Your Hornbill Experience Beyond the Festival
          </h2>
          <p className="text-primary-foreground/90 text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Discover the soul of Nagaland through its people, traditions, and landscapes. Each
            destination tells a story of resilience, culture, and natural beauty.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10">
              <div className="text-accent text-3xl font-bold mb-2">9</div>
              <div className="text-primary-foreground/90">Unique Destinations</div>
            </div>
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10">
              <div className="text-secondary text-3xl font-bold mb-2">16</div>
              <div className="text-primary-foreground/90">Naga Tribes</div>
            </div>
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10">
              <div className="text-accent text-3xl font-bold mb-2">10</div>
              <div className="text-primary-foreground/90">Festival Days</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/schedule"
              className="bg-accent text-accent-foreground px-10 py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all shadow-warm flex items-center justify-center space-x-3"
            >
              <Calendar size={24} />
              <span>Explore Festival Schedule</span>
              <ArrowRight size={20} />
            </Link>
            <button
              className="bg-transparent border-2 border-primary-foreground text-primary-foreground px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary-foreground hover:text-primary transition-all flex items-center justify-center space-x-3"
            >
              <MapPin size={24} />
              <span>Download Travel Guide</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Places;