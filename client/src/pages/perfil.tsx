import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReservationCard } from "@/components/reservation-card";
import { User, Mail, Phone, Calendar, Trophy } from "lucide-react";
import { useState } from "react";
import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";
import cementCourt from "@assets/generated_images/Cement_surface_padel_court_f98fa32a.png";

const mockReservations = [
  {
    id: 1,
    courtName: "Cancha Central",
    courtImage: grassCourt,
    date: new Date(2024, 11, 15, 18, 0),
    timeStart: "18:00",
    timeEnd: "19:30",
    status: "confirmed" as const,
    canCancel: true,
  },
  {
    id: 2,
    courtName: "Cancha 2",
    courtImage: cementCourt,
    date: new Date(2024, 11, 18, 10, 0),
    timeStart: "10:00",
    timeEnd: "11:30",
    status: "pending" as const,
    canCancel: true,
  },
  {
    id: 3,
    courtName: "Cancha VIP",
    courtImage: grassCourt,
    date: new Date(2024, 11, 8, 16, 0),
    timeStart: "16:00",
    timeEnd: "17:30",
    status: "cancelled" as const,
    canCancel: false,
  },
];

export default function Perfil() {
  const [name, setName] = useState("Juan Pérez");
  const [email, setEmail] = useState("juan.perez@email.com");
  const [phone, setPhone] = useState("+1 234 567 8900");

  const handleSave = () => {
    console.log("Saving profile:", { name, email, phone });
  };

  const handleCancelReservation = (id: number) => {
    console.log("Cancelling reservation:", id);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Mi Perfil</h1>
          <p className="text-muted-foreground">
            Gestiona tu información y consulta tus reservas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="flex flex-col items-center text-center mb-6">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                    JP
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{name}</h2>
                <p className="text-sm text-muted-foreground">{email}</p>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Miembro desde:</span>
                  <span className="font-medium">Enero 2024</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Trophy className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Reservas totales:</span>
                  <span className="font-medium">42</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger value="info" data-testid="tab-info">
                  Información Personal
                </TabsTrigger>
                <TabsTrigger value="reservations" data-testid="tab-reservations">
                  Mis Reservas
                </TabsTrigger>
              </TabsList>

              <TabsContent value="info">
                <Card className="p-6">
                  <h3 className="font-semibold text-lg mb-6">Editar Perfil</h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4" />
                        Nombre Completo
                      </Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-testid="input-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        data-testid="input-email"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4" />
                        Teléfono
                      </Label>
                      <Input
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        data-testid="input-phone"
                      />
                    </div>

                    <Button onClick={handleSave} className="w-full" data-testid="button-save-profile">
                      Guardar Cambios
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="reservations">
                <div className="space-y-4">
                  {mockReservations.map((reservation) => (
                    <ReservationCard
                      key={reservation.id}
                      {...reservation}
                      onCancel={() => handleCancelReservation(reservation.id)}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
