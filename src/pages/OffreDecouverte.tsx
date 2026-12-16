import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Calendar, Download, Phone } from "lucide-react";
import consignesAsset from "@/assets/consignes-seance-en-ligne.jpg.asset.json";
import { CARNET_PATH, HUMAN_DESIGN_URL, KOALENDAR_URL } from "@/lib/links";
import { sessionOffer } from "@/lib/sessionOffer";

const whatsappUrl = `https://wa.me/41762445552?text=${encodeURIComponent("Bonjour Matyas, je souhaite la découverte gratuite : lecture de la colonne vertébrale et courte méditation de recouvrement d’âme. Je t’envoie ma photo de profil récente.")}`;
const emailUrl = `mailto:matyas.challandes@gmail.com?subject=${encodeURIComponent("Découverte gratuite — lecture de colonne")}&body=${encodeURIComponent("Bonjour Matyas,\n\nJe souhaite découvrir ton approche.\nMon prénom et nom :\nMon numéro de téléphone :\n\nJe joins une photo de profil récente.\nMerci !")}`;

const OffreDecouverte = () => (
  <Layout>
    <Seo title="Découverte gratuite : lecture de colonne & méditation | Bevaix" description="Environ 30 minutes offertes avec Matyas : lecture de la colonne vertébrale et courte méditation de recouvrement d’âme. Autres séances au prix libre." path="/offre-decouverte-gratuite" />
    <section className="bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <p className="font-body text-sm text-primary mb-4">Gratuit · environ {sessionOffer.discovery.durationMinutes} minutes · sans engagement</p>
        <h1 className="font-heading text-3xl md:text-5xl text-foreground mb-6">Lecture de la colonne vertébrale &amp; méditation de recouvrement d’âme</h1>
        <p className="font-body leading-relaxed text-muted-foreground mb-6">Un premier échange pour découvrir mon approche spirituelle, accueillir ton ressenti et explorer ce qui demande de l’attention, sans obligation de poursuivre.</p>
        <Button asChild size="lg" className="h-auto min-h-12 py-3 whitespace-normal"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle />Je souhaite contacter Matyas</a></Button>
      </div>
    </section>
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-heading text-3xl text-foreground mb-6">Ce que comprend la découverte</h2>
        <ol className="space-y-6 font-body text-muted-foreground leading-relaxed">
          <li><h3 className="font-heading text-xl text-foreground mb-2">1. Ta lecture de colonne, transmise au préalable</h3>Envoie-moi une photo récente de toi de profil. Je te propose une lecture symbolique de la colonne vertébrale avec ses « clés de guérison » émotionnelles et spirituelles : des pistes de réflexion, pas un diagnostic.</li>
          <li><h3 className="font-heading text-xl text-foreground mb-2">2. Une courte méditation de recouvrement d’âme</h3>Pendant notre rencontre d’environ 30 minutes, je te guide dans une petite démonstration pour te reconnecter aux parties de toi que tu ressens comme éloignées. Tu restes libre d’arrêter à tout moment.</li>
          <li><h3 className="font-heading text-xl text-foreground mb-2">3. Un échange sur ce que tu ressens</h3>Nous faisons le point ensemble et, si tu le souhaites, nous envisageons une séance adaptée à tes besoins, au prix libre.</li>
        </ol>
        <h2 className="font-heading text-3xl text-foreground mt-10 mb-4">Se reconnecter à soi, en douceur</h2>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">Dans mon approche chamanique, le recouvrement d’âme est une façon symbolique de renouer avec des parties de soi mises à distance pour se protéger. L’intention est de retrouver davantage de présence et d’ancrage, sans forcer ce qui émerge.</p>
        <p className="font-body text-muted-foreground leading-relaxed mb-4">Nous pouvons explorer les thèmes de l’enfance, de la vie intra-utérine, de la conception ou d’avant la conception lorsqu’ils résonnent pour toi. Ces images sont des pistes spirituelles, pas une preuve d’événements passés ni une méthode pour établir des souvenirs. Les ressentis et les effets varient d’une personne à l’autre.</p>
        <p className="font-body text-sm text-muted-foreground">Cette découverte ne diagnostique pas une dissociation et ne remplace pas un accompagnement médical ou psychologique.</p>
        <h2 className="font-heading text-3xl text-foreground mt-10 mb-4">Et pour une séance complète ?</h2>
        <p className="font-body text-muted-foreground leading-relaxed">Toutes les autres séances sont payantes au <strong>prix libre</strong>, y compris le soin complet d’environ {sessionOffer.completeSession.durationMinutes / 60} heures. Énergétique, chamanisme, massage, kinésiologie (en formation, 1re année) et activation Kundalini se combinent selon tes besoins. <Link to="/offres" className="text-primary underline underline-offset-4">Voir les accompagnements et les montants indicatifs</Link>.</p>
        <p className="font-body text-sm leading-relaxed text-muted-foreground mt-6">Pour préparer ta rencontre, le <Link to={CARNET_PATH} className="text-primary underline underline-offset-4">carnet de préparation</Link> est facultatif. Tu peux aussi découvrir ta <a href={HUMAN_DESIGN_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">lecture d’âme Human Design</a>.</p>
      </div>
    </section>
    <section id="contact-offre" className="bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <h2 className="font-heading text-3xl text-foreground mb-5">Envie d’en parler ?</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button asChild size="lg"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle />Envoyer ma photo par WhatsApp</a></Button>
          <Button asChild size="lg" variant="outline"><a href={emailUrl}><Mail />Envoyer ma photo par email</a></Button>
          <Button asChild size="lg" variant="outline"><a href={KOALENDAR_URL} target="_blank" rel="noopener noreferrer"><Calendar />Prendre rendez-vous</a></Button>
          <Button asChild size="lg" variant="outline"><a href="tel:+41762445552"><Phone />+41 76 244 55 52</a></Button>
        </div>
        <p className="font-body text-sm text-muted-foreground mt-5">Par email à matyas.challandes@gmail.com, joins ta photo, ton prénom, ton nom et ton numéro de téléphone. Ton application de messagerie s’ouvre ; ajoute la photo et envoie ton message.</p>
      </div>
    </section>
    <section className="py-12">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <h2 className="font-heading text-2xl text-foreground mb-4">Préparer ta séance en ligne</h2>
        <details className="text-left font-body text-muted-foreground mb-5"><summary className="cursor-pointer text-primary underline underline-offset-4">Consulter les consignes</summary><img src={consignesAsset.url} alt="Consignes de préparation pour une séance énergétique en ligne" loading="lazy" className="w-full h-auto mt-4" /></details>
        <Button asChild variant="outline"><a href={consignesAsset.url} download="consignes-seance-en-ligne.jpg"><Download />Télécharger les consignes</a></Button>
      </div>
    </section>
  </Layout>
);
export default OffreDecouverte;
