import { useMemo, useState } from "react";
import { CourtCard } from "@/components/court-card";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Search, Filter, Calendar, Clock, Users, X, CheckCircle2, CircleCheck
} from "lucide-react";
import grassCourt from "@assets/generated_images/Grass_surface_padel_court_69dea328.png";
import cementCourt from "@assets/generated_images/Cement_surface_padel_court_f98fa32a.png";

// ------------------------------
// Mock de canchas (todas disponibles)
const mockCourts = [
  { id: 1, name: "Cancha Central", type: "Professional", surface: "Césped" as const, image: grassCourt, description: "Cancha principal con césped sintético de alta calidad", openHour: "08:00", closeHour: "23:00", available: true },
  { id: 2, name: "Cancha 2",       type: "Professional", surface: "Cemento" as const, image: cementCourt, description: "Superficie de cemento ideal para juego rápido",        openHour: "08:00", closeHour: "23:00", available: true },
  { id: 3, name: "Cancha 3",       type: "Standard",     surface: "Césped" as const, image: grassCourt, description: "Perfecta para partidos casuales y entrenamientos",     openHour: "08:00", closeHour: "22:00", available: true },
  { id: 4, name: "Cancha 4",       type: "Standard",     surface: "Cemento" as const, image: cementCourt, description: "Gran opción para principiantes",                    openHour: "09:00", closeHour: "21:00", available: true },
  { id: 5, name: "Cancha VIP",     type: "Premium",      surface: "Césped" as const, image: grassCourt, description: "Experiencia premium con servicios exclusivos",         openHour: "08:00", closeHour: "23:00", available: true },
  { id: 6, name: "Cancha 6",       type: "Standard",     surface: "Cemento" as const, image: cementCourt, description: "Cancha versátil para todos los niveles",             openHour: "08:00", closeHour: "22:00", available: true },
];

// ------------------------------
// Mock de reservas (muy pocas para que siempre haya turnos)
type Booking = { courtId: number; date: string; start: string; end: string; };
// const todayISO = new Date().toISOString().slice(0, 10);
const todayISO = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

const mockBookings: Booking[] = [
  { courtId: 1, date: todayISO, start: "18:00", end: "19:30" },
  { courtId: 2, date: todayISO, start: "20:30", end: "22:00" },
];

// ------------------------------
// Helpers horarios
function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function toHHMM(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function overlap(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  const aS = toMinutes(aStart), aE = toMinutes(aEnd);
  const bS = toMinutes(bStart), bE = toMinutes(bEnd);
  return Math.max(aS, bS) < Math.min(aE, bE);
}
function generateSlotsWithAvailability(opts: {
  dateISO: string; openHour: string; closeHour: string; durationMin: number; bookings: Booking[];
}) {
  const { dateISO, openHour, closeHour, durationMin, bookings } = opts;
  const open = toMinutes(openHour);
  const close = toMinutes(closeHour);
  const step = 30;
  const now = new Date();
  const isToday = dateISO === now.toISOString().slice(0, 10);
  const nowMin = now.getHours() * 60 + now.getMinutes() + 15;

  const slots: { start: string; end: string; disabled: boolean }[] = [];
  for (let t = open; t + durationMin <= close; t += step) {
    const start = toHHMM(t);
    const end = toHHMM(t + durationMin);
    if (isToday && t < nowMin) continue;
    const isBusy = bookings.some(b => overlap(start, end, b.start, b.end));
    slots.push({ start, end, disabled: isBusy });
  }
  return slots;
}

export default function Reservar() {
  // Filtros de listado
  const [searchQuery, setSearchQuery] = useState("");
  const [surfaceFilter, setSurfaceFilter] = useState<string>("all");

  // Toolbar global
  const [date, setDate] = useState<string>(todayISO);
  const [duration, setDuration] = useState<number>(90);
  const [players, setPlayers] = useState<number>(4);

  // Modal
  const [openModal, setOpenModal] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCourt, setSelectedCourt] = useState<(typeof mockCourts)[number] | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ start: string; end: string } | null>(null);

  // Datos usuario
  const [name, setName] = useState("Alejandro"); // mock
  const [phone, setPhone] = useState("+54 9 388 555-1234"); // mock
  const [email, setEmail] = useState("demo@ethercode.com"); // mock

  const [errors, setErrors] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // Filtro de canchas
  const filteredCourts = useMemo(() => {
    return mockCourts.filter((court) => {
      const matchesSearch = court.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSurface = surfaceFilter === "all" || court.surface === surfaceFilter;
      return matchesSearch && matchesSurface;
    });
  }, [searchQuery, surfaceFilter]);

  // Bookings por fecha
  const bookingsByDate = useMemo(() => mockBookings.filter(b => b.date === date), [date]);

  // Disponibilidad por cancha (cantidad de turnos libres)
  const availabilityByCourtId = useMemo(() => {
    const map = new Map<number, { free: number; total: number; next?: string }>();
    for (const c of mockCourts) {
      const bookings = bookingsByDate.filter(b => b.courtId === c.id);
      const slots = generateSlotsWithAvailability({
        dateISO: date,
        openHour: c.openHour,
        closeHour: c.closeHour,
        durationMin: duration,
        bookings,
      });
      const freeSlots = slots.filter(s => !s.disabled);
      map.set(c.id, {
        free: freeSlots.length,
        total: slots.length,
        next: freeSlots[0]?.start,
      });
    }
    return map;
  }, [bookingsByDate, date, duration]);

  // Slots para el modal de la cancha seleccionada
  const courtSlots = useMemo(() => {
    if (!selectedCourt) return [];
    const bookings = bookingsByDate.filter(b => b.courtId === selectedCourt.id);
    return generateSlotsWithAvailability({
      dateISO: date,
      openHour: selectedCourt.openHour,
      closeHour: selectedCourt.closeHour,
      durationMin: duration,
      bookings,
    });
  }, [selectedCourt, bookingsByDate, date, duration]);

  function openReserve(courtId: number) {
    const court = mockCourts.find(c => c.id === courtId) || null;
    setSelectedCourt(court);
    setSelectedSlot(null);
    setErrors(null);
    setStep(1);
    setOpenModal(true);
  }

  function validateStep1() {
    if (!selectedCourt) return "Seleccioná una cancha.";
    if (!selectedSlot) return "Seleccioná un horario disponible.";
    if (players < 2 || players > 8) return "Jugadores debe estar entre 2 y 8.";
    return null;
  }

  function handleNext() {
    const err = validateStep1();
    setErrors(err);
    if (!err) setStep(2);
  }

  function validateStep2() {
    if (!name.trim()) return "Ingresá tu nombre.";
    if (!phone.trim()) return "Ingresá tu teléfono.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Ingresá un email válido.";
    return null;
  }

  function handleConfirm() {
    const err = validateStep2();
    setErrors(err);
    if (err) return;

    setConfirming(true);
    // MOCK de confirmación (simula request)
    setTimeout(() => {
      setConfirming(false);
      setConfirmed(true);
      setTimeout(() => {
        setOpenModal(false);
        setConfirmed(false);
      }, 1400);
    }, 900);
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        {/* Título */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Reservar Cancha</h1>
          <p className="text-muted-foreground">
            Seleccioná tu cancha preferida y el horario que mejor te convenga.
          </p>
        </div>

        {/* Toolbar global con filtros y parámetros de disponibilidad */}
        <Card className="p-4 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Búsqueda */}
            <div className="lg:col-span-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar cancha..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-court"
              />
            </div>

            {/* Superficie */}
            <div className="lg:col-span-2">
              <Select value={surfaceFilter} onValueChange={setSurfaceFilter}>
                <SelectTrigger className="w-full" data-testid="select-surface-filter">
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

            {/* Fecha */}
            <div className="lg:col-span-2">
              <div className="text-xs text-muted-foreground mb-1 flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Fecha
              </div>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} data-testid="input-date" />
            </div>

            {/* Duración */}
            <div className="lg:col-span-2">
              <div className="text-xs text-muted-foreground mb-1 flex items-center gap-2">
                <Clock className="h-4 w-4" /> Duración
              </div>
              <Select value={String(duration)} onValueChange={(v) => setDuration(Number(v))}>
                <SelectTrigger className="w-full" data-testid="select-duration">
                  <SelectValue placeholder="Duración" />
                </SelectTrigger>
                <SelectContent>
                  {[60, 90, 120].map((d) => (
                    <SelectItem key={d} value={String(d)}>{d} min</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Jugadores */}
            <div className="lg:col-span-2">
              <div className="text-xs text-muted-foreground mb-1 flex items-center gap-2">
                <Users className="h-4 w-4" /> Jugadores
              </div>
              <Input
                type="number"
                min={2}
                max={8}
                step={1}
                value={players}
                onChange={(e) => setPlayers(Math.max(2, Math.min(8, Number(e.target.value) || 4)))}
                data-testid="input-players"
              />
            </div>
          </div>
        </Card>

        {/* Listado de canchas con disponibilidad resumida */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourts.map((court) => {
            const avail = availabilityByCourtId.get(court.id);
            const free = avail?.free ?? 0;
            const total = avail?.total ?? 0;
            const next = avail?.next;

            return (
              <div key={court.id} className="space-y-3">
                <CourtCard {...court} />
                <div className="flex items-center justify-between text-sm">
                  <div className="inline-flex items-center gap-1 text-emerald-500">
                    <CircleCheck className="w-4 h-4" />
                    <span>{free}/{total} turnos libres</span>
                    {next && <span className="text-muted-foreground">• Próximo: {next} hs</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => openReserve(court.id)}
                    disabled={!court.available || free === 0}
                    data-testid={`button-reserve-court-${court.id}`}
                  >
                    Reservar
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal (Step 1: seleccionar horario / Step 2: datos + confirmación) */}
      {openModal && selectedCourt && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => !confirming && setOpenModal(false)} />
          <Card className="relative w-full sm:max-w-2xl mx-auto rounded-t-2xl sm:rounded-2xl overflow-hidden bg-background">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <div className="flex items-center gap-3">
                <span className={`text-sm ${step === 1 ? "font-semibold" : "text-muted-foreground"}`}>1. Elegir horario</span>
                <span className="text-muted-foreground">•</span>
                <span className={`text-sm ${step === 2 ? "font-semibold" : "text-muted-foreground"}`}>2. Tus datos</span>
              </div>
              <button aria-label="Cerrar" className="p-2 rounded hover:bg-muted" onClick={() => !confirming && setOpenModal(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-5 space-y-4">
              {errors && (
                <div className="text-sm text-red-500 bg-red-100/60 dark:bg-red-500/10 border border-red-500/30 px-3 py-2 rounded">
                  {errors}
                </div>
              )}

              {step === 1 && (
                <>
                  <div className="text-sm">
                    <div className="font-medium">{selectedCourt.name}</div>
                    <div className="text-muted-foreground">
                      {selectedCourt.surface} • Abre {selectedCourt.openHour} — Cierra {selectedCourt.closeHour}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {courtSlots.map((slot) => {
                      const isActive = selectedSlot?.start === slot.start && selectedSlot?.end === slot.end;
                      const commonClasses = "px-3 py-2 rounded border text-sm transition";
                      return slot.disabled ? (
                        // En demo dejamos algunos ocupados para que se vea realista
                        <button
                          key={`${slot.start}-${slot.end}`}
                          className={`${commonClasses} bg-muted/60 border-border text-muted-foreground cursor-not-allowed opacity-70`}
                          disabled
                          aria-disabled
                          title="Ocupado"
                        >
                          {slot.start} — {slot.end}
                        </button>
                      ) : (
                        <button
                          key={`${slot.start}-${slot.end}`}
                          onClick={() => setSelectedSlot(slot)}
                          className={`${commonClasses} ${
                            isActive ? "bg-primary text-white border-primary" : "bg-muted hover:bg-muted/80 border-border"
                          }`}
                          aria-pressed={isActive}
                        >
                          {slot.start} — {slot.end}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <Calendar className="h-4 w-4" /> Fecha
                      </div>
                      <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <Clock className="h-4 w-4" /> Duración
                      </div>
                      <Select value={String(duration)} onValueChange={(v) => setDuration(Number(v))}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Duración" />
                        </SelectTrigger>
                        <SelectContent>
                          {[60, 90, 120].map((d) => (
                            <SelectItem key={d} value={String(d)}>{d} min</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <Users className="h-4 w-4" /> Jugadores
                      </div>
                      <Input
                        type="number"
                        min={2}
                        max={8}
                        step={1}
                        value={players}
                        onChange={(e) => setPlayers(Math.max(2, Math.min(8, Number(e.target.value) || 4)))}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button variant="outline" onClick={() => setOpenModal(false)}>Cancelar</Button>
                    <Button onClick={handleNext}>Continuar</Button>
                  </div>
                </>
              )}

              {step === 2 && selectedCourt && selectedSlot && (
                <>
                  {/* Resumen */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Cancha</div>
                      <div className="font-medium">{selectedCourt.name}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Fecha</div>
                      <div className="font-medium">{date}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Horario</div>
                      <div className="font-medium">{selectedSlot.start} — {selectedSlot.end} hs</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Duración</div>
                      <div className="font-medium">{duration} min</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Jugadores</div>
                      <div className="font-medium">{players}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Disponibilidad</div>
                      <div className="font-medium">Turno asegurado en el horario seleccionado</div>
                    </div>
                  </div>

                  {/* Datos de contacto (mock prellenado) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} />
                    <Input type="tel" placeholder="Tu teléfono" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <Input className="sm:col-span-2" type="email" placeholder="Tu email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Al confirmar, recibirás un correo/WhatsApp con el detalle de tu reserva. (Demo)
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Button variant="outline" onClick={() => setStep(1)}>Volver</Button>
                    <div className="flex gap-3">
                      <Button
                        className="min-w-[160px]"
                        onClick={handleConfirm}
                        disabled={confirming || confirmed}
                      >
                        {confirmed ? (
                          <>
                            <CheckCircle2 className="mr-2 h-5 w-5" />
                            ¡Confirmado!
                          </>
                        ) : confirming ? (
                          "Confirmando..."
                        ) : (
                          "Confirmar reserva"
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setOpenModal(false)} disabled={confirming}>
                        Cancelar
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
