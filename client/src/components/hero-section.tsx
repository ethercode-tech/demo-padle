import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users, X, CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/Padel_courts_hero_nighttime_b8352314.png";

type Court = { id: string; name: string; surface?: string };
const COURTS: Court[] = [
  { id: "c1", name: "Cancha 1 - Techada", surface: "Sintético" },
  { id: "c2", name: "Cancha 2 - Abierta", surface: "Sintético" },
];

const DURATIONS = [60, 90, 120]; // minutos
const DEFAULT_PLAYERS = 4;

export function HeroSection() {
  // Modal + pasos
  const [openModal, setOpenModal] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  // Datos de reserva (Paso 1)
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState<string>("19:00");
  const [duration, setDuration] = useState<number>(90);
  const [courtId, setCourtId] = useState<string>(COURTS[0].id);
  const [players, setPlayers] = useState<number>(DEFAULT_PLAYERS);

  // Datos de contacto (Paso 2)
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Estado de confirmación
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<string | null>(null);

  const selectedCourt = useMemo(() => COURTS.find(c => c.id === courtId), [courtId]);

  function resetFlow() {
    setStep(1);
    setErrors(null);
    setConfirming(false);
    setConfirmed(false);
  }

  function openReserve() {
    resetFlow();
    setOpenModal(true);
  }

  function validateStep1() {
    if (!date) return "Seleccioná una fecha.";
    if (!time) return "Seleccioná un horario.";
    if (!duration) return "Seleccioná la duración.";
    if (!courtId) return "Seleccioná una cancha.";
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
    // Aquí integrarías Supabase / API real
    setTimeout(() => {
      setConfirming(false);
      setConfirmed(true);
      setTimeout(() => {
        setOpenModal(false);
        setConfirmed(false);
      }, 1400);
    }, 900);
  }

  function scrollToCourts() {
    const el = document.querySelector("#canchas");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Tu Club de Pádel
          <span className="block text-primary mt-2">Siempre Disponible</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Reservá canchas en tiempo real, sumate a torneos y viví la mejor experiencia deportiva.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="w-full sm:w-auto text-base backdrop-blur-sm bg-primary hover-elevate active-elevate-2"
            onClick={openReserve}
            data-testid="button-reserve-now"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Reservar Ahora
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-base backdrop-blur-md bg-white/10 border-white/20 text-white hover:bg-white/20"
            onClick={scrollToCourts}
            data-testid="button-view-courts"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Ver Canchas
          </Button>
        </div>
      </div>

      {/* Indicador scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full" />
        </div>
      </div>

      {/* Modal: Paso 1 (Formulario) y Paso 2 (Confirmación) */}
      {openModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => !confirming && setOpenModal(false)} />
          <Card className="relative w-full sm:max-w-2xl mx-auto rounded-t-2xl sm:rounded-2xl overflow-hidden bg-background">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <div className="flex items-center gap-2">
                <Badge variant={step === 1 ? "default" : "outline"}>1</Badge>
                <span className={`text-sm ${step === 1 ? "font-semibold" : "text-muted-foreground"}`}>Seleccionar reserva</span>
                <span className="text-muted-foreground">•</span>
                <Badge variant={step === 2 ? "default" : "outline"}>2</Badge>
                <span className={`text-sm ${step === 2 ? "font-semibold" : "text-muted-foreground"}`}>Confirmar y datos</span>
              </div>
              <button
                aria-label="Cerrar"
                className="p-2 rounded hover:bg-muted"
                onClick={() => !confirming && setOpenModal(false)}
              >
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <Calendar className="h-4 w-4" /> Fecha
                      </label>
                      <Input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="bg-white/90 text-gray-900 dark:bg-muted dark:text-foreground"
                        data-testid="input-date"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Hora
                      </label>
                      <Input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        step={300}
                        className="bg-white/90 text-gray-900 dark:bg-muted dark:text-foreground"
                        data-testid="input-time"
                      />
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {["18:00", "19:00", "20:30", "22:00"].map(h => (
                          <button
                            key={h}
                            onClick={() => setTime(h)}
                            className={`px-2 py-1 rounded text-xs border transition
                              ${time === h ? "bg-primary text-white border-primary" : "bg-white/70 dark:bg-muted border-gray-300 dark:border-border hover:bg-white dark:hover:bg-muted/80"}`}
                            aria-pressed={time === h}
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs text-muted-foreground mb-2">Duración</label>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="h-10 rounded-md bg-white/90 text-gray-900 dark:bg-muted dark:text-foreground px-3 border border-gray-300 dark:border-border"
                        data-testid="select-duration"
                      >
                        {DURATIONS.map(d => (
                          <option key={d} value={d}>{d} min</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs text-muted-foreground mb-2">Cancha</label>
                      <select
                        value={courtId}
                        onChange={(e) => setCourtId(e.target.value)}
                        className="h-10 rounded-md bg-white/90 text-gray-900 dark:bg-muted dark:text-foreground px-3 border border-gray-300 dark:border-border"
                        data-testid="select-court"
                      >
                        {COURTS.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      {selectedCourt?.surface && (
                        <span className="mt-2 text-[11px] text-muted-foreground">
                          Superficie: {selectedCourt.surface}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <label className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4" /> Jugadores
                      </label>
                      <Input
                        type="number"
                        min={2}
                        max={8}
                        step={1}
                        value={players}
                        onChange={(e) => setPlayers(Math.max(2, Math.min(8, Number(e.target.value) || DEFAULT_PLAYERS)))}
                        className="bg-white/90 text-gray-900 dark:bg-muted dark:text-foreground"
                        data-testid="input-players"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button variant="outline" onClick={() => setOpenModal(false)}>Cancelar</Button>
                    <Button onClick={handleNext} data-testid="button-step1-next">
                      Continuar
                    </Button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  {/* Resumen */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Fecha</div>
                      <div className="font-medium">{date}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Hora</div>
                      <div className="font-medium">{time} hs</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Duración</div>
                      <div className="font-medium">{duration} min</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Cancha</div>
                      <div className="font-medium">{selectedCourt?.name}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Jugadores</div>
                      <div className="font-medium">{players}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground">Ubicación</div>
                      <div className="font-medium">Complejo de Pádel</div>
                    </div>
                  </div>

                  {/* Datos de contacto */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} data-testid="input-name" />
                    <Input type="tel" placeholder="Tu teléfono" value={phone} onChange={(e) => setPhone(e.target.value)} data-testid="input-phone" />
                    <Input className="sm:col-span-2" type="email" placeholder="Tu email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="input-email" />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Al confirmar, recibirás un correo/WhatsApp con el detalle de tu reserva. El pago se hará en el complejo o por link (si está habilitado).
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Button variant="outline" onClick={() => setStep(1)} data-testid="button-back">
                      Volver
                    </Button>
                    <div className="flex gap-3">
                      <Button
                        className="min-w-[160px]"
                        onClick={handleConfirm}
                        disabled={confirming || confirmed}
                        data-testid="button-confirm-reservation"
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
    </section>
  );
}
