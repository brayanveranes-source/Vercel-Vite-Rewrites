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
import { useEffect } from "react";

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

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    
    // In mockup mode, we simulate the email sending
    toast({
      title: "Solicitud recibida",
      description: `En un entorno real, este mensaje se enviaría a brayanveranes@gmail.com con los datos de ${values.name}.`,
    });
    
    // Simulate network delay
    setTimeout(() => {
      form.reset();
    }, 1000);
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
                        <Input placeholder="Tu nombre" {...field} />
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
                        <Input placeholder="tucorreo@ejemplo.com" {...field} />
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
                          <SelectTrigger>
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
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" size="lg">Enviar mensaje</Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
