import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import culturalGallery from '@/assets/hornbill (1).jpg';
import heroBanner from '@/assets/hero-banner.jpg';
import dzukouValley from '@/assets/dzukou.jpeg';
import khonomaVillage from '@/assets/war.jpg';
import kisamaHeritage from '@/assets/kisama.png';
import monDistrict from '@/assets/mon.jpg';

const PhotoGallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    {
      src: culturalGallery,
      caption: 'Traditional Naga Cultural Elements – Hornbill Festival',
      location: 'Various Locations'
    },
    {
      src: heroBanner,
      caption: 'Traditional Naga Dance Performance',
      location: 'Kisama Heritage Village'
    },
    {
      src: dzukouValley,
      caption: 'Valley of Flowers in Full Bloom',
      location: 'Dzukou Valley'
    },
    {
      src: khonomaVillage,
      caption: 'Asia\'s First Green Village',
      location: 'Khonoma Village'
    },
    {
      src: kisamaHeritage,
      caption: 'Festival Hub and Cultural Showcase',
      location: 'Kisama Heritage Village'
    },
    {
      src: monDistrict,
      caption: 'Konyak Tribe Traditional Warrior',
      location: 'Mon District'
    }
  ];

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Camera size={32} className="text-primary mr-3" />
              <h2 className="text-3xl font-bold text-foreground">Photo Gallery</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Immerse yourself in the visual journey of Nagaland's cultural heritage and natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl cursor-pointer cultural-card"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold text-sm mb-1">{image.caption}</h3>
                  <p className="text-white/80 text-xs">{image.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-accent transition-colors z-10"
          >
            <X size={32} />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 text-white hover:text-accent transition-colors z-10"
          >
            <ChevronLeft size={48} />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 text-white hover:text-accent transition-colors z-10"
          >
            <ChevronRight size={48} />
          </button>

          <div className="max-w-5xl max-h-[90vh] mx-4">
            <img
              src={images[currentImage].src}
              alt={images[currentImage].caption}
              className="max-w-full max-h-full object-contain"
            />
            <div className="text-center mt-4 text-white">
              <h3 className="text-xl font-semibold mb-2">{images[currentImage].caption}</h3>
              <p className="text-white/80">{images[currentImage].location}</p>
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentImage ? 'bg-accent' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoGallery;