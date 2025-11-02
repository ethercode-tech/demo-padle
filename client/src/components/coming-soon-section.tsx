import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coffee, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export function ComingSoonSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      console.log("Subscribed:", email);
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
        <Card className="p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
          
          <div className="relative z-10">
            <Badge className="mb-4" data-testid="badge-coming-soon">
              Próximamente
            </Badge>
            
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Coffee className="w-8 h-8 text-primary" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Bar & Confitería</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Estamos preparando un espacio especial para que disfrutes con amigos después del partido. 
              Bebidas refrescantes, snacks saludables y mucho más.
            </p>
            
            <div className="max-w-md mx-auto">
              <p className="text-sm text-muted-foreground mb-4">
                Sé el primero en enterarte cuando abramos
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button
                  onClick={handleSubscribe}
                  disabled={subscribed}
                  data-testid="button-subscribe"
                >
                  <Bell className="mr-2 h-4 w-4" />
                  {subscribed ? "¡Suscrito!" : "Notificarme"}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
