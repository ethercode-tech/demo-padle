import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

interface CourtCardProps {
  id: number;
  name: string;
  type: string;
  surface: "Césped" | "Cemento";
  image: string;
  description: string;
  openHour: string;
  closeHour: string;
  available: boolean;
}

export function CourtCard({
  name,
  type,
  surface,
  image,
  description,
  openHour,
  closeHour,
  available,
}: CourtCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300">
      <div className="relative aspect-[4/3]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <Badge
          className="absolute top-3 right-3"
          variant={surface === "Césped" ? "default" : "secondary"}
        >
          {surface}
        </Badge>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="font-bold text-xl mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{openHour} - {closeHour}</span>
            </div>
          </div>
        </div>
        
        <Button
          className="w-full"
          variant={available ? "default" : "secondary"}
          disabled={!available}
          data-testid={`button-view-availability-${name.toLowerCase().replace(/\s/g, "-")}`}
        >
          <Calendar className="mr-2 h-4 w-4" />
          {available ? "Ver Disponibilidad" : "No Disponible"}
        </Button>
      </div>
    </Card>
  );
}
