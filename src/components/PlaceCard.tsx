import { MapPin, Star, ExternalLink, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PlaceCardProps {
  id: string;
  name: string;
  description: string;
  location: string;
  highlights: string[];
  culturalSignificance: string;
  stayOptions: (string | { name: string })[];
  image: string;
  category: string;
}

const PlaceCard = ({ 
  id,
  name, 
  description, 
  location, 
  highlights, 
  culturalSignificance, 
  stayOptions, 
  image,
  category 
}: PlaceCardProps) => {
  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'nature': return 'bg-success/10 text-success border-success/20';
      case 'heritage': return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'adventure': return 'bg-accent/10 text-accent border-accent/20';
      case 'culture': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  return (
    <div className="cultural-card group overflow-hidden">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(category)}`}>
            {category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <h3 className="text-white text-xl font-bold mb-1">{name}</h3>
          <div className="flex items-center text-white/90 text-sm">
            <MapPin size={14} className="mr-1" />
            {location}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Description */}
        <p className="text-foreground/80 leading-relaxed">{description}</p>

        {/* Cultural Significance */}
        <div className="bg-accent/5 rounded-lg p-3 border border-accent/10">
          <h4 className="text-sm font-semibold text-accent mb-1">Cultural Significance</h4>
          <p className="text-sm text-foreground/70">{culturalSignificance}</p>
        </div>

        {/* Highlights */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
            <Star size={16} className="mr-2 text-accent" />
            Highlights
          </h4>
          <div className="flex flex-wrap gap-2">
            {highlights.map((highlight, index) => (
              <span 
                key={index}
                className="bg-muted rounded-full px-3 py-1 text-xs text-muted-foreground"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* Stay Options */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
            <Home size={16} className="mr-2 text-secondary" />
            Stay Options
          </h4>
          <div className="space-y-2">
            {stayOptions && stayOptions.length > 0 && stayOptions.map((option, index) => (
              <div key={index} className="flex items-center justify-between bg-card/50 rounded-lg p-2 border border-border/50">
                <span className="text-sm text-foreground/80">
                  {typeof option === 'string' ? option : (option as any)?.name || 'N/A'}
                </span>
                <button className="text-secondary hover:text-secondary/80 transition-colors">
                  <ExternalLink size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Link to={`/places/${id}`} className="btn-tribal flex-1 text-center">
            View Details
          </Link>
          <button className="btn-festival flex-1">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceCard;