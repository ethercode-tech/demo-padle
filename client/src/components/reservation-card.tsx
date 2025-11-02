import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, X } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ReservationCardProps {
  id: number;
  courtName: string;
  courtImage: string;
  date: Date;
  timeStart: string;
  timeEnd: string;
  status: "pending" | "confirmed" | "cancelled";
  canCancel: boolean;
  onCancel?: () => void;
}

const statusConfig = {
  pending: { label: "Pendiente", variant: "secondary" as const },
  confirmed: { label: "Confirmada", variant: "default" as const },
  cancelled: { label: "Cancelada", variant: "destructive" as const },
};

export function ReservationCard({
  courtName,
  courtImage,
  date,
  timeStart,
  timeEnd,
  status,
  canCancel,
  onCancel,
}: ReservationCardProps) {
  const statusInfo = statusConfig[status];

  return (
    <Card className="p-4 hover-elevate">
      <div className="flex gap-4">
        <div className="w-24 h-24 rounded-md overflow-hidden flex-shrink-0">
          <img
            src={courtImage}
            alt={courtName}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="font-semibold text-lg">{courtName}</h4>
            <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
          </div>
          
          <div className="space-y-1 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="font-mono">
                {format(date, "PPP", { locale: es })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{timeStart} - {timeEnd}</span>
            </div>
          </div>
          
          {canCancel && status === "confirmed" && (
            <Button
              variant="outline"
              size="sm"
              onClick={onCancel}
              data-testid="button-cancel-reservation"
            >
              <X className="mr-2 h-4 w-4" />
              Cancelar
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
