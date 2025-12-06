import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  interest: z.string().min(1),
  message: z.string().optional(),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      // Get Resend client
      const { client, fromEmail } = await getUncachableResendClient();
      
      // Map interest values to readable course names
      const interestMap: Record<string, string> = {
        fundamentos: "Fundamentos de finanzas",
        inversion: "Inversión desde cero",
        deuda: "Crédito y deuda responsable"
      };
      
      const courseName = interestMap[validatedData.interest] || validatedData.interest;
      
      // Send email to brayanveranes@gmail.com
      await client.emails.send({
        from: fromEmail,
        to: 'brayanveranes@gmail.com',
        subject: `Nueva inscripción: ${courseName}`,
        html: `
          <h2>Nueva inscripción al curso</h2>
          <p><strong>Nombre:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Curso de interés:</strong> ${courseName}</p>
          ${validatedData.message ? `<p><strong>Mensaje:</strong></p><p>${validatedData.message}</p>` : ''}
          <hr />
          <p style="color: #666; font-size: 12px;">Este mensaje fue enviado desde el formulario de contacto de Finanzas Inteligentes.</p>
        `,
      });
      
      res.json({ 
        success: true, 
        message: "Mensaje enviado correctamente" 
      });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ 
        success: false, 
        message: "Error al enviar el mensaje. Por favor, inténtalo de nuevo." 
      });
    }
  });

  return httpServer;
}
