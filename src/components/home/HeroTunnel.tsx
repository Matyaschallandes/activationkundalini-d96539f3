import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import matyasPhoto from "@/assets/matyas-photo.jpg";
import { Button } from "@/components/ui/button";

const HeroTunnel = () => (
  <section className="relative overflow-hidden">
    <img src={heroBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-background/90" />
    <div className="relative container mx-auto max-w-5xl px-6 py-12 md:py-16 text-center">
      <img src={matyasPhoto} alt="Matyas Challandes, Karmaequilego à Bevaix" width={112} height={112} className="mx-auto mb-5 h-28 w-28 rounded-full object-cover border border-primary/40" fetchPriority="high" />
      <h1 className="font-heading text-3xl md:text-5xl font-light leading-tight text-foreground mb-5">Activation Kundalini &amp; soins chamaniques <span className="text-gradient-gold italic">à Bevaix</span></h1>
      <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto mb-4">Retrouver de l’espace dans ton corps, accueillir ce qui pèse et te reconnecter à toi. Je suis Matyas : je t’accompagne avec écoute, à ton rythme.</p>
      <p className="font-body text-sm text-primary mb-6">Bevaix, Neuchâtel · Énergétique à distance · Séances au prix libre</p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Button asChild size="lg"><a href="tel:+41762445552"><Phone />Parlons de tes besoins</a></Button>
        <Button asChild variant="outline" size="lg"><Link to="/offres">Les séances et les prix<ArrowRight /></Link></Button>
      </div>
    </div>
  </section>
);
export default HeroTunnel;
