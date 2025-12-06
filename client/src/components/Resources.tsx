import { Calculator, CheckSquare, FileSpreadsheet, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const resources = [
  {
    title: "Calculadora de ahorro",
    description: "Calcula cuánto ahorrarás con metas mensuales claras y realistas.",
    icon: Calculator,
    action: "Probar ahora"
  },
  {
    title: "Checklist: empezar a invertir",
    description: "Pasos prácticos y seguros antes de realizar tu primera inversión.",
    icon: CheckSquare,
    action: "Descargar"
  },
  {
    title: "Plantilla de presupuesto",
    description: "Plantilla profesional en Excel / Google Sheets para gestionar tus gastos.",
    icon: FileSpreadsheet,
    action: "Descargar"
  }
];

export default function Resources() {
  return (
    <section id="recursos" className="py-24">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Recursos gratuitos</h2>
            <p className="text-lg text-muted-foreground">
              Herramientas diseñadas por expertos para facilitar tu camino financiero.
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">Ver todos los recursos</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-card border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <resource.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
              <p className="text-muted-foreground mb-6">{resource.description}</p>
              <a href="#contacto" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all group-hover:underline">
                {resource.action} <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-8 md:hidden">
          <Button variant="outline" className="w-full">Ver todos los recursos</Button>
        </div>
      </div>
    </section>
  );
}
