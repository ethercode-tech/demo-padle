import { StatsCard } from "../stats-card";
import { Calendar, Users, TrendingUp, Trophy } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Reservas Hoy"
        value="24"
        icon={Calendar}
        description="8 canchas activas"
        trend={{ value: 12, positive: true }}
      />
      <StatsCard
        title="Usuarios Activos"
        value="156"
        icon={Users}
        description="Este mes"
        trend={{ value: 8, positive: true }}
      />
      <StatsCard
        title="Ocupación"
        value="87%"
        icon={TrendingUp}
        description="Promedio semanal"
      />
      <StatsCard
        title="Torneos Activos"
        value="3"
        icon={Trophy}
        description="2 finalizando pronto"
      />
    </div>
  );
}
