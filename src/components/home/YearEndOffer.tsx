import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sessionOffer } from "@/lib/sessionOffer";

const YearEndOffer = () => (
  <section aria-labelledby="year-end-offer-title" className="border-b border-primary/25 bg-muted/30 py-8 md:py-10">
    <div className="container mx-auto max-w-5xl px-6 text-center">
      <p className="font-body text-sm text-primary mb-2">Karmaequilego · Matyas Challandes</p>
      <h2 id="year-end-offer-title" className="font-heading text-2xl md:text-3xl text-foreground mb-3">Ta découverte gratuite · environ {sessionOffer.discovery.durationMinutes} minutes</h2>
      <p className="font-body text-sm md:text-base leading-relaxed text-muted-foreground max-w-2xl mx-auto mb-5">
        Une lecture de ta colonne vertébrale avec ses clés de guérison émotionnelles et spirituelles,
        puis une courte méditation de recouvrement d’âme pour découvrir mon approche. Sans engagement.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Button asChild size="lg" className="h-auto min-h-12 py-3 whitespace-normal"><a href="https://wa.me/41762445552?text=Bonjour%20Matyas%2C%20je%20souhaite%20d%C3%A9couvrir%20ton%20approche."><MessageCircle />Contacter Matyas</a></Button>
        <Button asChild variant="outline" size="lg"><Link to="/offre-decouverte-gratuite">Voir la découverte<ArrowRight /></Link></Button>
      </div>
    </div>
  </section>
);
export default YearEndOffer;
