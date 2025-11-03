import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation } from "lucide-react";

export function LocationSection() {
  const googleMapsUrl = "https://www.google.com/maps/embed?pb=!4v1762135965693!6m8!1m7!1sHsVq6m_tIaoynkCNPa8ZJQ!2m2!1d-24.16754788294666!2d-65.3260879523944!3f49.350529089754374!4f-10.56875639995738!5f0.7820865974627469"
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <Card className="p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />

          <div className="relative z-10">
            <Badge className="mb-4">Ubicación</Badge>

            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-primary" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Estamos donde la energía del pádel se vive al máximo
            </h2>

            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Nuestro complejo está ubicado en una zona accesible y rodeada de naturaleza, 
              ideal para disfrutar del deporte, el aire libre y un ambiente de comunidad.  
              Vení a conocernos y viví la experiencia completa.
            </p>

            {/* Mapa embebido */}
            <div className="mb-8">
              <div className="relative overflow-hidden rounded-xl shadow-lg h-[300px] sm:h-[400px]">
                <iframe
                  src={googleMapsUrl}
                  width="100%"
                  height="100%"
                  allowFullScreen
                  loading="lazy"
                  className="border-0 rounded-xl"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación del complejo"
                ></iframe>
              </div>
            </div>

            <Button
              asChild
              className="mt-4"
              data-testid="button-get-directions"
            >
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation className="mr-2 h-4 w-4" />
                Ver en Google Maps
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
