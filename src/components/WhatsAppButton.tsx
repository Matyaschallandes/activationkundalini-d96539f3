import { MessageCircle, HelpCircle } from "lucide-react";

const PHONE = "41762445552";
const waUrl = (msg: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

/** Boutons flottants visibles sur toutes les pages : demande d'explications + WhatsApp. */
const WhatsAppButton = () => (
  <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-2">
    <a
      href={waUrl("Bonjour Matyas, je souhaite te contacter pour des explications.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Je souhaite contacter Matyas pour des explications"
      className="flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-2.5 font-body text-xs sm:text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 max-w-[15rem] sm:max-w-none"
    >
      <HelpCircle className="h-5 w-5 shrink-0" />
      <span>Je souhaite contacter Matyas pour des explications</span>
    </a>
    <a
      href={waUrl("Bonjour Matyas, j'aimerais en savoir plus sur tes soins.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter via WhatsApp"
      className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full p-3 md:px-5 md:py-3 shadow-lg transition-all duration-300 hover:scale-105"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  </div>
);

export default WhatsAppButton;
