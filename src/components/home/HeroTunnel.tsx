import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Video, Clock, Gift, BookOpen, Calendar, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import matyasPhoto from "@/assets/matyas-photo.jpg";
import ContactFormDialog from "../ContactFormDialog";
import { CARNET_PATH, KOALENDAR_URL, HUMAN_DESIGN_URL } from "@/lib/links";

const HeroTunnel = () => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" aria-hidden />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 md:py-28 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div className="text-center md:text-left">
            <p className="font-body tracking-[0.25em] uppercase text-xs text-primary mb-4">
              Activation Kundalini à Neuchâtel · Chamanisme &amp; énergie
            </p>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-[3.4rem] font-light leading-[1.15] mb-6 text-foreground">
              Guérisseur &amp; chamane à Neuchâtel :{" "}
              <span className="text-gradient-gold italic font-medium">activation Kundalini à Bevaix</span>
            </h1>

            <p className="font-body text-foreground/85 text-lg md:text-xl leading-relaxed mb-10">
              Tu as l'impression de tourner en rond malgré tous tes efforts ? Et si tu pouvais enfin mettre des mots sur ce qui te bloque ?
            </p>

            <p className="font-body text-foreground/75 leading-relaxed mb-10">
              Je m'appelle Matyas Challandes. À Bevaix, dans le canton de Neuchâtel, j'accompagne
              par l'<Link to="/la-kundalini" className="text-primary underline underline-offset-4">Activation Kundalini</Link>,
              le <Link to="/chamanisme-neuchatel" className="text-primary underline underline-offset-4">chamanisme</Link> et
              la <Link to="/kinesiologie-neuchatel" className="text-primary underline underline-offset-4">kinésiologie</Link> (en formation, 1re année),
              en présentiel ou à distance dans toute la Suisse romande.
            </p>

            <div className="border border-primary/30 bg-card/80 backdrop-blur-sm rounded-sm p-6 md:p-8 mb-8 text-left">
              <p className="font-body font-semibold tracking-[0.25em] uppercase text-xs text-primary mb-3">
                Offert · lecture de la colonne vertébrale
              </p>
              <p className="font-body text-foreground/90 text-base md:text-lg leading-relaxed mb-4">
                Je te transmets au préalable la <strong>lecture de ta colonne vertébrale</strong> avec ses clés de guérison,
                et je détecte d'éventuelles <strong>dissociations ou pertes d'âme</strong> à réintégrer.
              </p>
              <p className="font-body text-foreground/85 text-sm md:text-base leading-relaxed mb-5">
                Puis on échange lors d'un <strong>entretien de 30 minutes</strong>. Toutes les autres séances sont en
                <strong> don libre</strong> ; le <strong>soin complet de 2h est à 120 CHF</strong>.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-body text-sm text-foreground/75">
                <li className="flex items-center gap-1.5"><Gift className="w-4 h-4 text-primary" /> Offert</li>
                <li className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Entretien 30 min</li>
                <li className="flex items-center gap-1.5"><Video className="w-4 h-4 text-primary" /> En visioconférence</li>
                <li className="flex items-center gap-1.5"><span className="text-primary">✦</span> Sans engagement</li>
              </ul>
            </div>

            <div className="mb-8 text-left">
              <h2 className="font-heading text-2xl text-foreground mb-5">Les étapes de ton parcours</h2>
              <ol className="relative space-y-0 border-l border-primary/30 ml-5">
              <li className="relative pb-5 pl-8">
                <span className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background font-heading text-primary">1</span>
              <a
                href={KOALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 border border-primary/30 hover:border-primary bg-card/60 backdrop-blur-sm rounded-sm p-4 transition-all duration-300"
              >
                <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="font-body text-sm text-foreground">
                  <strong>Prendre contact & fixer un rendez-vous</strong>
                  <span className="block text-xs text-muted-foreground mt-0.5">Réserve ton créneau directement sur le calendrier en ligne.</span>
                </span>
              </a>
              </li>
              <li className="relative pb-5 pl-8">
                <span className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background font-heading text-primary">2</span>
              <Link
                to={CARNET_PATH}
                className="flex items-start gap-3 border border-primary/30 hover:border-primary bg-card/60 backdrop-blur-sm rounded-sm p-4 transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="font-body text-sm text-foreground">
                  <strong>Remplir le carnet de préparation</strong>
                  <span className="block text-xs text-muted-foreground mt-0.5">
                    Il ouvre les tiroirs de l'inconscient pour préparer à libérer ce qui est prêt à l'être. Pas obligatoire, mais très conseillé.
                  </span>
                </span>
              </Link>
              </li>
              <li className="relative pb-5 pl-8">
                <span className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background font-heading text-primary">3</span>
              <a
                href={HUMAN_DESIGN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 border border-primary/30 hover:border-primary bg-card/60 backdrop-blur-sm rounded-sm p-4 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="font-body text-sm text-foreground">
                  <strong>Lecture d'âme — Human Design</strong>
                  <span className="block text-xs text-muted-foreground mt-0.5">
                    Mieux comprendre comment tu fonctionnes et pourquoi tu es né(e). Très conseillé : pendant l'activation, cela aide à reconnecter avec la personne que tu es censé(e) incarner.
                  </span>
                </span>
              </a>
              </li>
              {[
                ["4", "Échange au début de la séance", "Tu me parles de ce qui se passe dans ta vie. On revient sur tes préparations si tu le souhaites."],
                ["5", "Détection des blocages", "Je réalise le test énergétique afin de cibler ce qui te bloque."],
                ["6", "Activation ou soin", "On termine par une activation Kundalini, un soin chamanique — ou les deux."],
              ].map(([number, title, text], index) => (
                <li key={number} className={`relative pl-8 ${index < 2 ? "pb-5" : ""}`}>
                  <span className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background font-heading text-primary">{number}</span>
                  <div className="border border-primary/30 bg-card/60 backdrop-blur-sm rounded-sm p-4">
                    <strong className="font-body text-sm text-foreground">{title}</strong>
                    <p className="font-body text-xs text-muted-foreground mt-1 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center md:justify-start">
              <a
                href={KOALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-gold text-primary-foreground font-body font-semibold tracking-wider uppercase text-sm px-9 py-5 rounded-sm text-center hover:shadow-gold transition-all duration-500"
              >
                Réserver mon entretien de 30 min
              </a>
              <button
                onClick={() => setDialogOpen(true)}
                className="inline-flex items-center justify-center gap-2 border border-primary/50 text-foreground font-body font-medium tracking-wider uppercase text-sm px-7 py-5 rounded-sm hover:bg-primary/10 transition-all duration-500"
              >
                <Phone className="w-4 h-4" /> En parler avec Matyas
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-gold opacity-25 blur-2xl rounded-full" aria-hidden />
              <img
                src={matyasPhoto}
                alt="Matyas Challandes, accompagnant en soins énergétiques à Bevaix (Neuchâtel)"
                className="relative w-48 h-48 md:w-72 md:h-72 object-cover rounded-full border-2 border-primary/40 shadow-gold"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      <ContactFormDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  );
};

export default HeroTunnel;
