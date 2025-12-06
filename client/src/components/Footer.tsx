import { Wallet } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Wallet className="h-4 w-4" />
            </div>
            <span className="font-heading font-bold text-lg">Finanzas<span className="font-light text-muted-foreground">Inteligentes</span></span>
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>&copy; {currentYear} Finanzas Inteligentes — Educación Financiera.</p>
            <p className="mt-1">Todos los derechos reservados.</p>
          </div>
          
          <nav className="flex gap-6 text-sm text-muted-foreground">
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
            <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
