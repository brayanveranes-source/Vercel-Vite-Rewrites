import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Qué dicen nuestros alumnos</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
            <Quote className="h-8 w-8 text-accent mb-4 opacity-80" />
            <blockquote className="space-y-4">
              <p className="text-lg leading-relaxed">
                "Gracias al curso entendí cómo ahorrar para la vivienda. Muy claro y aplicable. Antes veía las finanzas como algo imposible, ahora tengo un plan."
              </p>
              <footer className="flex items-center gap-3 pt-4">
                <div className="h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">L</div>
                <div>
                  <div className="font-semibold">Laura M.</div>
                  <div className="text-sm opacity-80">Diseñadora Gráfica</div>
                </div>
              </footer>
            </blockquote>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
            <Quote className="h-8 w-8 text-accent mb-4 opacity-80" />
            <blockquote className="space-y-4">
              <p className="text-lg leading-relaxed">
                "La sección de inversión fue excelente. Comencé a diversificar con ETFs y por primera vez siento que mi dinero trabaja por mí."
              </p>
              <footer className="flex items-center gap-3 pt-4">
                <div className="h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">M</div>
                <div>
                  <div className="font-semibold">Marcos R.</div>
                  <div className="text-sm opacity-80">Ingeniero de Software</div>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
