import { CourtCard } from "../court-card";
import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";

export default function CourtCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <CourtCard
        id={1}
        name="Cancha Central"
        type="Professional"
        surface="Césped"
        image={grassCourt}
        description="Cancha principal con césped sintético de alta calidad"
        openHour="08:00"
        closeHour="23:00"
        available={true}
      />
    </div>
  );
}
