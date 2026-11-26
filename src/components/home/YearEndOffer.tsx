import { CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import offerAsset from "@/assets/offre-speciale-fin-annee.png.asset.json";
import { Button } from "@/components/ui/button";
import { KOALENDAR_URL } from "@/lib/links";

const whatsappUrl = `https://wa.me/41762445552?text=${encodeURIComponent("Bonjour Matyas, je souhaite recevoir la lecture offerte de ma colonne vertébrale. Je t’envoie ma photo de profil récente.")}`;
const emailUrl = `mailto:matyas.challandes@gmail.com?subject=${encodeURIComponent("Lecture de la colonne vertébrale — ma photo")}&body=${encodeURIComponent("Bonjour Matyas,\n\nJe souhaite recevoir la lecture offerte de ma colonne vertébrale.\n\nMon prénom et nom :\nMon numéro de téléphone :\n\nJe joins à cet email une photo de profil récente, prise aujourd’hui.\n\nMerci !")}`;

const YearEndOffer = () => (
  <section aria-labelledby="year-end-offer-title" className="bg-background pb-10 pt-8 md:pb-14">
    <div className="container mx-auto max-w-6xl px-4 md:px-6">
      <h2 id="year-end-offer-title" className="py-5 text-center font-heading text-3xl font-semibold text-primary md:text-4xl">
        Offert : lecture de ta colonne vertébrale et entretien de 30 minutes
      </h2>
      <img
        src={offerAsset.url}
        alt="Karmaequilego : lecture offerte de la colonne vertébrale à partir d’une photo de profil, clés de guérison et entretien de 30 minutes."
        width={1152}
        height={768}
        fetchPriority="high"
        className="block h-auto w-full"
      />
      <div className="mx-auto max-w-4xl pt-7 text-center">
        <h3 className="font-heading text-2xl text-foreground md:text-3xl">
          Et si votre corps avait quelque chose à vous faire explorer ?
        </h3>
        <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground md:text-base">
          Vous avez l’impression de tourner en rond ou de porter trop de choses ? Offrez-vous un moment pour vous,
          avec une <strong className="text-foreground">lecture offerte et sans engagement</strong>. Toutes les autres séances sont en don libre, et le soin complet de 2h est à 120 CHF.
        </p>
        <div className="mt-6 grid gap-5 text-left md:grid-cols-3">
          <div>
            <h4 className="font-heading text-xl text-foreground">1. La lecture de votre colonne</h4>
            <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
              Envoyez une photo de vous de profil, récente et prise le jour même. Je vous transmets à l’avance la lecture de votre colonne vertébrale : les vertèbres repérées et leurs clés de guérison émotionnelles et spirituelles.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-xl text-foreground">2. Dissociation ou perte d’âme</h4>
            <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
              Je détecte d’éventuelles dissociations ou pertes d’âme (fragments) qui seraient à réintégrer lors d’un soin.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-xl text-foreground">3. Un entretien de 30 minutes</h4>
            <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
              Nous échangeons 30 minutes maximum sur votre lecture, vos questions et la suite possible. Pas de soin pendant cet entretien.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3 font-body">
            <a href={KOALENDAR_URL} target="_blank" rel="noopener noreferrer"><CalendarDays />Réserver mon entretien de 30 min</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal py-3 font-body">
            <a href="tel:+41762445552"><Phone />Contacter Matyas</a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="h-auto min-h-12 whitespace-normal py-3 font-body">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle />Envoyer ma photo par WhatsApp</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal py-3 font-body">
            <a href={emailUrl}><Mail />Envoyer ma photo par email</a>
          </Button>
        </div>
        <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">
          Par email à <a className="text-primary underline underline-offset-4" href={emailUrl}>matyas.challandes@gmail.com</a>,
          pensez à joindre votre photo et votre <strong className="text-foreground">numéro de téléphone</strong>.
          Téléphone / WhatsApp : <a href="tel:+41762445552" className="text-primary underline underline-offset-4">+41 76 244 55 52</a>.
        </p>
        <p className="mt-3 font-body text-xs leading-relaxed text-muted-foreground">
          Cette exploration propose des pistes de réflexion, pas un diagnostic médical. Elle ne remplace pas un suivi médical.
        </p>
      </div>
    </div>
  </section>
);

export default YearEndOffer;