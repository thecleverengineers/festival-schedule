import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Calendar, 
  Star, 
  ExternalLink,
  Camera,
  Car,
  Bus,
  Plane,
  Home,
  Utensils,
  Mountain,
  Heart
} from 'lucide-react';
import { getPlaceById } from '../data/places';
import { Button } from '../components/ui/button';

const DestinationDetail = () => {
  const { id } = useParams();
  const place = getPlaceById(id || '');
  const [selectedImage, setSelectedImage] = useState(0);

  if (!place) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Destination Not Found</h1>
            <p className="text-muted-foreground mb-6">The destination you're looking for doesn't exist.</p>
            <Link to="/places">
              <Button variant="default">
                <ArrowLeft className="mr-2" size={16} />
                Back to Places
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'nature': return <Mountain size={16} />;
      case 'heritage': return <Home size={16} />;
      case 'culture': return <Heart size={16} />;
      default: return <MapPin size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img 
          src={place.image} 
          alt={place.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Floating motifs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="cultural-motif" style={{top: '10%', left: '5%', animationDelay: '0s'}}></div>
          <div className="cultural-motif" style={{top: '20%', right: '10%', animationDelay: '2s'}}></div>
          <div className="cultural-motif" style={{bottom: '30%', left: '15%', animationDelay: '4s'}}></div>
        </div>

        <div className="absolute bottom-8 left-8 text-white max-w-2xl">
          <Link to="/places" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Places
          </Link>
          <h1 className="text-5xl font-bold mb-2 text-glow">{place.name}</h1>
          <p className="text-xl text-white/90">{place.tagline}</p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Description */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">About {place.name}</h2>
                <div className="space-y-4">
                  {place.fullDescription.map((paragraph, index) => (
                    <p key={index} className="text-foreground/80 leading-relaxed text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Cultural Significance */}
              <div className="bg-accent/5 rounded-xl p-6 border border-accent/10">
                <h3 className="text-xl font-semibold text-accent mb-3 flex items-center">
                  <Heart size={20} className="mr-2" />
                  Cultural Significance
                </h3>
                <p className="text-foreground/80">{place.culturalSignificance}</p>
              </div>
            </div>

            {/* Quick Facts Box */}
            <div className="space-y-6">
              <div className="cultural-card p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin size={16} className="text-primary mr-3" />
                    <div>
                      <span className="block text-sm text-muted-foreground">Location</span>
                      <span className="text-foreground font-medium">{place.distanceFromKohima}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="text-primary mr-3" />
                    <div>
                      <span className="block text-sm text-muted-foreground">Best Time</span>
                      <span className="text-foreground font-medium">{place.bestTimeToVisit}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {getCategoryIcon(place.category)}
                    <div className="ml-3">
                      <span className="block text-sm text-muted-foreground">Category</span>
                      <span className="text-foreground font-medium capitalize">{place.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="text-primary mr-3" />
                    <div>
                      <span className="block text-sm text-muted-foreground">Duration</span>
                      <span className="text-foreground font-medium">{place.recommendedDuration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Map Placeholder */}
              <div className="cultural-card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                  <MapPin size={18} className="mr-2 text-primary" />
                  Location
                </h3>
                <div className="bg-muted rounded-lg h-48 flex items-center justify-center border border-border">
                  <div className="text-center">
                    <MapPin size={32} className="mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground text-sm">Interactive map coming soon</p>
                    <p className="text-xs text-muted-foreground mt-1">{place.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Camera size={24} className="mr-3 text-primary" />
            Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {place.gallery.map((image, index) => (
              <div 
                key={index}
                className="aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedImage(index)}
              >
                <img 
                  src={image} 
                  alt={`${place.name} gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Things to Do */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">Things to Do & Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                <Star size={20} className="mr-2 text-accent" />
                Activities
              </h3>
              <ul className="space-y-3">
                {place.thingsToDo.map((activity, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2.5 mr-3 flex-shrink-0"></div>
                    <span className="text-foreground/80">{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Key Highlights</h3>
              <div className="flex flex-wrap gap-3">
                {place.highlights.map((highlight, index) => (
                  <span 
                    key={index}
                    className="bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Home size={24} className="mr-3 text-secondary" />
            Where to Stay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {place.stayOptions.map((stay, index) => (
              <div key={index} className="cultural-card p-6 group hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{stay.name}</h3>
                    <span className="text-sm text-muted-foreground">{stay.type}</span>
                  </div>
                  <div className="flex items-center bg-accent/10 text-accent px-2 py-1 rounded-full text-sm">
                    <Star size={12} className="mr-1" />
                    {stay.rating}
                  </div>
                </div>
                <p className="text-primary font-semibold text-lg mb-3">{stay.price}</p>
                <ul className="space-y-2 mb-4">
                  {stay.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-foreground/70 flex items-center">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant="outline">
                  <ExternalLink size={16} className="mr-2" />
                  Book Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Experiences */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center">
            <Utensils size={24} className="mr-3 text-accent" />
            Local Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {place.localExperiences.map((experience, index) => (
              <div key={index} className="bg-card/50 rounded-lg p-4 border border-border/50 hover:bg-card transition-colors">
                <p className="text-foreground/80">{experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Reach */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8">How to Reach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="cultural-card p-6 text-center">
              <Car size={32} className="mx-auto text-primary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">By Road</h3>
              <p className="text-sm text-foreground/80">{place.howToReach.road}</p>
            </div>
            <div className="cultural-card p-6 text-center">
              <Bus size={32} className="mx-auto text-secondary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">By Bus</h3>
              <p className="text-sm text-foreground/80">{place.howToReach.bus}</p>
            </div>
            <div className="cultural-card p-6 text-center">
              <Plane size={32} className="mx-auto text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-2">By Air</h3>
              <p className="text-sm text-foreground/80">{place.howToReach.airport}</p>
            </div>
            <div className="cultural-card p-6 text-center">
              <MapPin size={32} className="mx-auto text-success mb-3" />
              <h3 className="font-semibold text-foreground mb-2">From Kisama</h3>
              <p className="text-sm text-foreground/80">{place.howToReach.fromKisama}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Explore?</h2>
          <p className="text-foreground/80 mb-8 max-w-2xl mx-auto">
            Discover more amazing destinations in Nagaland and plan your complete Hornbill Festival experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/places">
              <Button size="lg" variant="default">
                Explore More Places
              </Button>
            </Link>
            <Link to="/schedule">
              <Button size="lg" variant="outline">
                View Festival Schedule
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationDetail;