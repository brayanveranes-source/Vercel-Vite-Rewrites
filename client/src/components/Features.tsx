import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Fundamentos de finanzas",
    description: "Presupuesto, ahorro y gestión de gastos.",
    price: "Gratis",
    features: [
      "Plan de gastos 50/30/20",
      "Herramientas de presupuesto",
      "Casos prácticos"
    ],
    delay: 0,
    value: "fundamentos"
  },
  {
    title: "Inversión desde cero",
    description: "Instrumentos, riesgo y diversificación.",
    price: "Gratis",
    features: [
      "Acciones y ETFs",
      "Fondos indexados",
      "Plan de inversión"
    ],
    highlight: true,
    delay: 0.1,
    value: "inversion"
  },
  {
    title: "Crédito y deuda responsable",
    description: "Cómo usar crédito sin afectar tu futuro.",
    price: "Gratis",
    features: [
      "Tipos de crédito",
      "Gestión de deudas",
      "Mejora de score"
    ],
    delay: 0.2,
    value: "deuda"
  }
];

interface FeaturesProps {
  onEnroll: (interest: string) => void;
}

export default function Features({ onEnroll }: FeaturesProps) {
  const handleEnroll = (e: React.MouseEvent, value: string) => {
    e.preventDefault();
    onEnroll(value);
    const element = document.querySelector("#contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="cursos" className="section py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Cursos destacados</h2>
          <p className="text-lg text-muted-foreground">
            Aprende por módulos con ejercicios prácticos y casos reales diseñados para impulsar tu libertad financiera.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: course.delay }}
            >
              <Card className={`h-full flex flex-col ${course.highlight ? 'border-primary shadow-lg relative overflow-hidden' : ''}`}>
                {course.highlight && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3">
                    {course.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Check className="h-3 w-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t pt-6">
                  <span className="text-2xl font-bold text-foreground">{course.price}</span>
                  <Button variant={course.highlight ? "default" : "outline"} onClick={(e) => handleEnroll(e, course.value)}>
                    Inscribirme <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
