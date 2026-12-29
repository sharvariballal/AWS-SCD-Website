import React from 'react';

interface PhotoItem {
  id: string;
  url: string;
  caption: string;
}

const eventPhotos: PhotoItem[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    caption: 'Community Networking & Keynote',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    caption: 'Collaborative Team Builds',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    caption: 'Hands-on Cloud Workshop',
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    caption: 'Main Stage Keynote',
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    caption: 'Builder Hackathon Teams',
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    caption: 'Interactive Stage Demos',
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
    caption: 'Swag Distributions & Moments',
  },
];

export const MarqueeCarousel: React.FC = () => {
  // Duplicate array for seamless infinite rolling loop
  const duplicatedPhotos = [...eventPhotos, ...eventPhotos];

  return (
    <section className="py-16 bg-glow/90 border-y border-brand/25 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        {/* Flashback Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-lilac animate-ping" />
          <span>Flashback</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-2">
          Moments in the Cloud
        </h2>
        <p className="text-sm font-medium text-plum max-w-xl mx-auto">
          Glimpse the energy, collaborative builds, and community spirit from our previous editions.
        </p>
      </div>

      {/* Infinite Rolling Track with Photos */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge blur gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-glow to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-glow to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-5 py-4">
          {duplicatedPhotos.map((photo, index) => (
            <div
              key={`${photo.id}-${index}`}
              className="w-72 sm:w-80 h-52 shrink-0 group rounded-2xl overflow-hidden border border-brand/25 shadow-lg relative cursor-pointer transition-all duration-300 hover:scale-105 hover:border-brand/60 hover:shadow-[0_0_25px_rgba(124,75,201,0.4)]"
            >
              {/* Image */}
              <img
                src={photo.url}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Sleek bottom gradient overlay with caption */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-night/95 via-night/50 to-transparent flex items-end p-3.5">
                <span className="text-xs font-bold text-glow group-hover:text-blush transition-colors drop-shadow-sm truncate">
                  {photo.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
