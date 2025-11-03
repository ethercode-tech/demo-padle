import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  id: number;
  name: string;
  type: "Standard" | "Professional" | "Premium" | string;
  surface: "Césped" | "Cemento" | string;
  image: string;
  description: string;
  openHour: string;
  closeHour: string;
  available?: boolean;
};

export function CourtCard(props: Props) {
  const { name, type, surface, image, description, openHour, closeHour } = props;
  const typeColor =
    type === "Premium" ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" :
    type === "Professional" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
    "bg-sky-500/20 text-sky-300 border-sky-500/30";

  return (
    <Card className="overflow-hidden">
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{name}</h3>
          <div className="flex gap-2">
            <Badge className={`border ${typeColor}`}>{type}</Badge>
            <Badge variant="outline">{surface}</Badge>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">{description}</p>

        <div className="text-xs text-muted-foreground">
          Horario: {openHour} — {closeHour}
        </div>
      </div>
    </Card>
  );
}
