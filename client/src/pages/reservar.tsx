import { CourtCard } from "@/components/court-card";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";
import cementCourt from "@assets/generated_images/Cement_surface_padel_court_f98fa32a.png";

const mockCourts = [
  {
    id: 1,
    name: "Cancha Central",
    type: "Professional",
    surface: "Césped" as const,
    image: grassCourt,
    description: "Cancha principal con césped sintético de alta calidad",
    openHour: "08:00",
    closeHour: "23:00",
    available: true,
  },
  {
    id: 2,
    name: "Cancha 2",
    type: "Professional",
    surface: "Cemento" as const,
    image: cementCourt,
    description: "Superficie de cemento ideal para juego rápido",
    openHour: "08:00",
    closeHour: "23:00",
    available: true,
  },
  {
    id: 3,
    name: "Cancha 3",
    type: "Standard",
    surface: "Césped" as const,
    image: grassCourt,
    description: "Perfecta para partidos casuales y entrenamientos",
    openHour: "08:00",
    closeHour: "22:00",
    available: true,
  },
  {
    id: 4,
    name: "Cancha 4",
    type: "Standard",
    surface: "Cemento" as const,
    image: cementCourt,
    description: "Gran opción para principiantes",
    openHour: "09:00",
    closeHour: "21:00",
    available: false,
  },
  {
    id: 5,
    name: "Cancha VIP",
    type: "Premium",
    surface: "Césped" as const,
    image: grassCourt,
    description: "Experiencia premium con servicios exclusivos",
    openHour: "08:00",
    closeHour: "23:00",
    available: true,
  },
  {
    id: 6,
    name: "Cancha 6",
    type: "Standard",
    surface: "Cemento" as const,
    image: cementCourt,
    description: "Cancha versátil para todos los niveles",
    openHour: "08:00",
    closeHour: "22:00",
    available: true,
  },
];

export default function Reservar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [surfaceFilter, setSurfaceFilter] = useState<string>("all");

  const filteredCourts = mockCourts.filter((court) => {
    const matchesSearch = court.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSurface = surfaceFilter === "all" || court.surface === surfaceFilter;
    return matchesSearch && matchesSurface;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Reservar Cancha</h1>
          <p className="text-muted-foreground">
            Selecciona tu cancha preferida y elige el horario que mejor te convenga
          </p>
        </div>

        <Card className="p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar cancha..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-court"
              />
            </div>
            <Select value={surfaceFilter} onValueChange={setSurfaceFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-surface-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Superficie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="Césped">Césped</SelectItem>
                <SelectItem value="Cemento">Cemento</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourts.map((court) => (
            <CourtCard key={court.id} {...court} />
          ))}
        </div>

        {filteredCourts.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">
              No se encontraron canchas con los filtros seleccionados
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
