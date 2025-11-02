import { ReservationCard } from "../reservation-card";
import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";

export default function ReservationCardExample() {
  return (
    <div className="p-8 max-w-2xl space-y-4">
      <ReservationCard
        id={1}
        courtName="Cancha Central"
        courtImage={grassCourt}
        date={new Date(2024, 11, 15)}
        timeStart="18:00"
        timeEnd="19:30"
        status="confirmed"
        canCancel={true}
        onCancel={() => console.log("Cancel reservation")}
      />
      <ReservationCard
        id={2}
        courtName="Cancha 2"
        courtImage={grassCourt}
        date={new Date(2024, 11, 10)}
        timeStart="10:00"
        timeEnd="11:30"
        status="pending"
        canCancel={false}
      />
    </div>
  );
}
