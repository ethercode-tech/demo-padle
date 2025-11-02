import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";
import cementCourt from "@assets/generated_images/Cement_surface_padel_court_f98fa32a.png";
import socialArea from "@assets/generated_images/Padel_club_social_area_6eebd2e6.png";
import playersAction from "@assets/generated_images/Players_in_action_match_714dd27e.png";
import locker from "@assets/generated_images/Club_locker_room_amenities_94e30624.png";
import heroImage from "@assets/generated_images/Padel_courts_hero_nighttime_b8352314.png";

const galleryImages = [
  { src: grassCourt, title: "Cancha Césped", aspect: "aspect-[4/3]" },
  { src: cementCourt, title: "Cancha Cemento", aspect: "aspect-[4/3]" },
  { src: playersAction, title: "Acción en Juego", aspect: "aspect-[4/3]" },
  { src: socialArea, title: "Área Social", aspect: "aspect-[4/3]" },
  { src: heroImage, title: "Vista Nocturna", aspect: "aspect-[16/9] md:col-span-2" },
  { src: locker, title: "Vestuarios", aspect: "aspect-[4/3]" },
];

export function GallerySection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Galería</h2>
          <p className="text-muted-foreground text-lg">
            Conoce nuestras instalaciones de primera clase
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`${image.aspect} relative overflow-hidden rounded-md group cursor-pointer`}
              data-testid={`image-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-lg p-4">{image.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
