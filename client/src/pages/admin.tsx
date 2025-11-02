import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/stats-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, TrendingUp, Trophy, Edit, Trash2, Plus, Check, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const mockUsers = [
  { id: 1, name: "Juan Pérez", email: "juan@email.com", role: "user", active: true },
  { id: 2, name: "María García", email: "maria@email.com", role: "user", active: true },
  { id: 3, name: "Admin User", email: "admin@email.com", role: "admin", active: true },
];

const mockReservations = [
  {
    id: 1,
    userName: "Juan Pérez",
    courtName: "Cancha Central",
    date: "2024-12-15",
    time: "18:00 - 19:30",
    status: "pending" as const,
  },
  {
    id: 2,
    userName: "María García",
    courtName: "Cancha 2",
    date: "2024-12-16",
    time: "10:00 - 11:30",
    status: "confirmed" as const,
  },
  {
    id: 3,
    userName: "Carlos Ruiz",
    courtName: "Cancha VIP",
    date: "2024-12-14",
    time: "16:00 - 17:30",
    status: "cancelled" as const,
  },
];

const mockCourts = [
  { id: 1, name: "Cancha Central", surface: "Césped", status: "active" },
  { id: 2, name: "Cancha 2", surface: "Cemento", status: "active" },
  { id: 3, name: "Cancha VIP", surface: "Césped", status: "maintenance" },
];

export default function Admin() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-muted-foreground">
            Gestiona canchas, reservas y usuarios
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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

        <Tabs defaultValue="reservations" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="reservations" data-testid="tab-reservations">
              Reservas
            </TabsTrigger>
            <TabsTrigger value="courts" data-testid="tab-courts">
              Canchas
            </TabsTrigger>
            <TabsTrigger value="users" data-testid="tab-users">
              Usuarios
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reservations">
            <Card>
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-lg">Gestión de Reservas</h2>
                <Button size="sm" data-testid="button-new-reservation">
                  <Plus className="mr-2 h-4 w-4" />
                  Nueva Reserva
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Cancha</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Horario</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockReservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                      <TableCell className="font-medium">{reservation.userName}</TableCell>
                      <TableCell>{reservation.courtName}</TableCell>
                      <TableCell className="font-mono text-sm">{reservation.date}</TableCell>
                      <TableCell className="font-mono text-sm">{reservation.time}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            reservation.status === "confirmed"
                              ? "default"
                              : reservation.status === "pending"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {reservation.status === "confirmed"
                            ? "Confirmada"
                            : reservation.status === "pending"
                            ? "Pendiente"
                            : "Cancelada"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            data-testid={`button-approve-${reservation.id}`}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            data-testid={`button-cancel-${reservation.id}`}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="courts">
            <Card>
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-lg">Gestión de Canchas</h2>
                <Button size="sm" data-testid="button-new-court">
                  <Plus className="mr-2 h-4 w-4" />
                  Nueva Cancha
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Superficie</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockCourts.map((court) => (
                    <TableRow key={court.id}>
                      <TableCell className="font-medium">{court.name}</TableCell>
                      <TableCell>{court.surface}</TableCell>
                      <TableCell>
                        <Badge variant={court.status === "active" ? "default" : "secondary"}>
                          {court.status === "active" ? "Activa" : "Mantenimiento"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            data-testid={`button-edit-court-${court.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            data-testid={`button-delete-court-${court.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-lg">Gestión de Usuarios</h2>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                          {user.role === "admin" ? "Admin" : "Usuario"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.active ? "default" : "destructive"}>
                          {user.active ? "Activo" : "Bloqueado"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          data-testid={`button-edit-user-${user.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
