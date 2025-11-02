import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";
import heroImage from "@assets/generated_images/Padel_courts_hero_nighttime_b8352314.png";

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Tu Club de Pádel
          <span className="block text-primary mt-2">Siempre Disponible</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Reserva canchas en tiempo real, únete a torneos y vive la mejor experiencia deportiva
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="w-full sm:w-auto text-base backdrop-blur-sm bg-primary hover-elevate active-elevate-2"
            data-testid="button-reserve-now"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Reservar Ahora
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-base backdrop-blur-md bg-white/10 border-white/20 text-white hover:bg-white/20"
            data-testid="button-view-courts"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Ver Canchas
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}
