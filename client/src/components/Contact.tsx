import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Ingresa un correo electrónico válido."),
  interest: z.string().min(1, "Por favor selecciona un área de interés."),
  message: z.string().optional(),
});

interface ContactProps {
  defaultInterest?: string;
}

export default function Contact({ defaultInterest }: ContactProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      interest: "",
      message: "",
    },
  });

  // Update the interest field when the prop changes (e.g., from a "Subscribe" button click)
  useEffect(() => {
    if (defaultInterest) {
      form.setValue("interest", defaultInterest);
    }
  }, [defaultInterest, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: "¡Mensaje enviado!",
          description: "Nos pondremos en contacto contigo pronto.",
        });
        form.reset();
      } else {
        toast({
          title: "Error",
          description: data.message || "Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error de conexión",
        description: "No se pudo enviar el mensaje. Verifica tu conexión a internet.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contacto" className="py-24">
      <div className="container max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 bg-primary/5 rounded-3xl p-8 md:p-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Únete y empieza a aprender</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Déjanos tus datos y te enviaremos información sobre los cursos y recursos gratuitos que mejor se adapten a tus metas.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-background p-3 rounded-lg border">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <h4 className="font-semibold">Newsletter Semanal</h4>
                  <p className="text-sm text-muted-foreground">Tips financieros directo a tu bandeja.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-background p-3 rounded-lg border">
                  <span className="text-2xl">🎓</span>
                </div>
                <div>
                  <h4 className="font-semibold">Acceso Prioritario</h4>
                  <p className="text-sm text-muted-foreground">Entérate primero de nuevos cursos.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background p-6 rounded-2xl shadow-sm border">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input placeholder="Tu nombre" {...field} data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Correo electrónico</FormLabel>
                      <FormControl>
                        <Input placeholder="tucorreo@ejemplo.com" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="interest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>¿Qué te interesa?</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-interest">
                            <SelectValue placeholder="Selecciona una opción" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="fundamentos">Fundamentos</SelectItem>
                          <SelectItem value="inversion">Inversión</SelectItem>
                          <SelectItem value="deuda">Crédito y deuda</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mensaje (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="¿Tienes alguna pregunta específica?" 
                          className="resize-none" 
                          {...field} 
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg" 
                  disabled={isSubmitting}
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
