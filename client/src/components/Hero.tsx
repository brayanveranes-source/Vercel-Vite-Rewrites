import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/3d_illustration_of_financial_growth_and_savings.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative overflow-hidden pt-16 md:pt-24 pb-16">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">
            Aprende a manejar tu dinero <span className="text-primary">con confianza</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance max-w-lg">
            Cursos prácticos, guías y herramientas para ahorrar, invertir y planificar tu futuro financiero — sin jerga complicada.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Button size="lg" onClick={() => scrollToSection("#cursos")}>
              Ver cursos
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection("#recursos")}>
              Guías gratuitas
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t">
            <div>
              <p className="text-3xl font-bold text-primary">+10</p>
              <p className="text-sm text-muted-foreground font-medium">Cursos</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">50+</p>
              <p className="text-sm text-muted-foreground font-medium">Recursos</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">4.8</p>
              <p className="text-sm text-muted-foreground font-medium">Valoración</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl -z-10" />
          <img 
            src={heroImage} 
            alt="Ilustración de finanzas y crecimiento" 
            className="w-full h-auto rounded-2xl shadow-2xl border border-white/20 bg-white/50 backdrop-blur-sm"
          />
        </motion.div>
      </div>
    </section>
  );
}
