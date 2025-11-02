import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { useState } from "react";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface TimeSlotPickerProps {
  date: Date;
  slots: TimeSlot[];
  onSelectSlot?: (time: string) => void;
}

export function TimeSlotPicker({ date, slots, onSelectSlot }: TimeSlotPickerProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleSlotClick = (time: string, available: boolean) => {
    if (!available) return;
    setSelectedSlot(time);
    onSelectSlot?.(time);
    console.log("Selected slot:", time);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Horarios Disponibles</h3>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {slots.map((slot) => (
          <Button
            key={slot.time}
            variant={selectedSlot === slot.time ? "default" : "outline"}
            size="sm"
            disabled={!slot.available}
            onClick={() => handleSlotClick(slot.time, slot.available)}
            className="font-mono text-xs"
            data-testid={`button-timeslot-${slot.time.replace(":", "")}`}
          >
            {slot.time}
          </Button>
        ))}
      </div>
      
      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-primary" />
          <span>Seleccionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm border-2 border-border" />
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-muted" />
          <span>Ocupado</span>
        </div>
      </div>
    </Card>
  );
}
