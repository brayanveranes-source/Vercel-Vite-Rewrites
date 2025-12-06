import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-secondary/30">
      <div className="container max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Preguntas frecuentes</h2>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="bg-card border rounded-lg px-4">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary py-6">
              ¿Necesito experiencia financiera previa?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-6">
              No. Nuestros cursos están diseñados para comenzar desde cero. Usamos un lenguaje sencillo y ejemplos prácticos de la vida cotidiana para que cualquiera pueda entender y aplicar los conceptos inmediatamente.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="bg-card border rounded-lg px-4">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary py-6">
              ¿Ofrecen certificación?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-6">
              Sí, al completar nuestros cursos principales obtendrás un certificado digital que puedes añadir a tu perfil de LinkedIn o currículum para demostrar tus nuevas habilidades.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="bg-card border rounded-lg px-4">
            <AccordionTrigger className="text-lg font-medium hover:no-underline hover:text-primary py-6">
              ¿Hay soporte o mentoría?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-6">
              Absolutamente. Dependiendo del plan que elijas, tendrás acceso a nuestro canal exclusivo de comunidad en Discord, sesiones de preguntas y respuestas en vivo mensuales, o incluso mentoría 1 a 1.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
