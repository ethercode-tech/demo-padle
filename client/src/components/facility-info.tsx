import { Card } from "@/components/ui/card";
import { Clock, MapPin, DollarSign, Users, Trophy, Coffee } from "lucide-react";

const facilities = [
  {
    icon: MapPin,
    title: "Ubicación",
    description: "Av. Principal 1234, Ciudad Deportiva",
    detail: "Fácil acceso y estacionamiento gratuito"
  },
  {
    icon: Clock,
    title: "Horarios",
    description: "Lunes a Domingo",
    detail: "08:00 AM - 11:00 PM"
  },
  {
    icon: DollarSign,
    title: "Precios",
    description: "Desde $20/hora",
    detail: "Descuentos por membresía mensual"
  },
  {
    icon: Users,
    title: "Capacidad",
    description: "8 Canchas Profesionales",
    detail: "Césped y cemento disponibles"
  },
  {
    icon: Trophy,
    title: "Torneos",
    description: "Competencias Mensuales",
    detail: "Rankings y premios para ganadores"
  },
  {
    icon: Coffee,
    title: "Bar & Confitería",
    description: "Próximamente",
    detail: "Área social y cafetería"
  }
];

export function FacilityInfo() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestras Instalaciones</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Todo lo que necesitas para disfrutar del mejor pádel
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`card-facility-${index}`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{facility.title}</h3>
                    <p className="text-foreground mb-1">{facility.description}</p>
                    <p className="text-sm text-muted-foreground">{facility.detail}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
