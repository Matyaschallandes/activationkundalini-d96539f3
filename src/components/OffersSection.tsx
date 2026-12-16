import { Check, CreditCard } from "lucide-react";
import { useState } from "react";
import ContactFormDialog from "./ContactFormDialog";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import { isPaymentsConfigured } from "@/lib/stripe";
import { sessionOffer } from "@/lib/sessionOffer";

const offers = [
  {
    name: "Découverte",
    subtitle: "Renaissance Intérieure",
    price: "111",
    duration: "1 séance · 90 à 120 min",
    description: "Idéale pour découvrir mon approche et initier un premier changement profond.",
    features: [
      "Échange et bilan énergétique",
      "Tests énergétiques (inspirés de la kinésiologie)",
      "Identification de la cause profonde",
      "Libération émotionnelle",
      "Nettoyage et rééquilibrage énergétique",
      "Recouvrement d'âme si nécessaire",
      "Activation Kundalini si appropriée",
      "Conseils personnalisés",
    ],
    highlighted: false,
    free: false,
  },
  {
    name: "Transformation",
    subtitle: "Réactivation du Pouvoir Sacré",
    price: "333",
    duration: "3 séances + suivi personnalisé",
    description: "Pour transformer durablement ta vie et retrouver ton pouvoir intérieur. Programme d'intégration 21 jours inclus.",
    features: [
      "Tests énergétiques à chaque séance",
      "Identification et libération des causes profondes",
      "Libération émotionnelle",
      "Recouvrement d'âme",
      "Activation Kundalini",
      "Rééquilibrage énergétique",
      "Suivi personnalisé entre les séances",
      "Programme 21 jours (méditations, exercices, respiration, journal)",
    ],
    highlighted: false,
    free: false,
  },
  {
    name: "Premium",
    subtitle: "Métamorphose de l'Âme",
    price: "555",
    duration: "5 séances + accompagnement complet",
    description: "L'accompagnement le plus complet pour une véritable renaissance intérieure. Programme d'intégration 21 jours avancé inclus.",
    features: [
      "Tests énergétiques approfondis",
      "Libération des traumatismes et mémoires",
      "Libération émotionnelle avancée",
      "Recouvrement d'âme",
      "Activation Kundalini",
      "Rééquilibrage énergétique complet",
      "Dissolution des pactes et liens limitants",
      "Suivi prioritaire entre les séances",
      "Programme 21 jours avancé + bonus (audio, plan d'action, intégration)",
    ],
    highlighted: true,
    free: false,
  },
  {
    name: "Alchimie Totale",
    subtitle: "Transformation Sans Limite",
    price: "999",
    duration: "Accompagnement illimité",
    description: "L'engagement le plus profond : un nombre illimité de soins, d'exercices et de discussions. La transformation jusqu'au bout — je t'accompagne sans limite de temps jusqu'à ce que la métamorphose soit complète.",
    features: [
      "Soins énergétiques illimités",
      "Discussions et appels illimités",
      "Exercices et pratiques personnalisées illimités",
      "Activation Kundalini complète et progressive",
      "Libération totale des traumatismes et mémoires",
      "Dissolution complète des pactes et liens karmiques",
      "Programme 21 jours avancé + intégration profonde",
      "Suivi prioritaire jusqu'à la transformation intégrale",
      "Accès à tous les bonus (audios, rituels, plan d'action)",
    ],
    highlighted: false,
    ultimate: true,
    free: false,
  },
];


const alaCarteOffers = [
  {
    name: "Initiation Reiki Kundalini",
    price: "300",
    duration: "4 niveaux · Programme complet",
    description: "Une mini formation transformatrice pour apprendre à donner des soins énergétiques puissants. À distance ou en présentiel, avec suivi personnalisé.",
    features: [
      "4 niveaux d'initiation progressifs",
      "Activation à distance ou en présentiel",
      "Toutes les techniques enseignées",
      "Programme complet pour pratiquer les soins",
      "Suivi personnalisé inclus",
      "Énergie Kundalini d'une puissance exceptionnelle",
    ],
    special: true,
  },
  {
    name: "Nettoyage de Maison",
    price: "80",
    duration: "~1h",
    description: "Purification énergétique complète de votre espace de vie. En présentiel ou à distance (envoi de photos de chaque pièce).",
    features: [
      "Élimination des entités et énergies négatives",
      "Purification des murs et mémoire des lieux",
      "Contrôle des réseaux Hartmann",
      "Détection des perturbations électromagnétiques",
      "En présentiel ou à distance (photos)",
    ],
    special: false,
  },
  {
    name: "Soin Énergétique",
    price: "80",
    duration: "~1h",
    description: "Soin profond pour rééquilibrer votre champ énergétique et libérer les blocages.",
    features: [
      "Respiration alchimique",
      "Activation de la Kundalini",
      "Techniques énergétiques avancées",
      "Nettoyage et rééquilibrage du corps énergétique",
    ],
    special: false,
  },
  {
    name: "Lecture d'Âme au Pendule",
    price: "80",
    duration: "~1h",
    description: "Analyse de tes données de naissance (astrologie, Human Design, numérologie) pour révéler ta nature profonde, tes blocages inconscients et ta mission de vie — une étape essentielle avant tout travail énergétique.",
    features: [
      "Identification des blocages",
      "Analyse des chemins de vie",
      "Détection des parasites énergétiques",
      "Maladies chroniques et problèmes d'incarnation",
      "Guidance personnalisée",
    ],
    special: false,
  },
  {
    name: "Soins Chamaniques",
    price: "80",
    duration: "~1h · À distance ou en présentiel",
    description: "Soins chamaniques traditionnels pour libérer, protéger et reconnecter à ton essence. Désenvoûtement, recouvrement d'âme, vision intuitive et dégagement d'entités.",
    features: [
      "Désenvoûtement",
      "Recouvrement d'âme",
      "Vision intuitive",
      "Dégagement d'entités",
      "Protection énergétique",
    ],
    special: false,
  },
  {
    name: "Bannissement & Nettoyage Énergétique",
    price: "60",
    duration: "À distance ou en présentiel",
    description: "Dissolution de pactes conscients ou inconscients, magie noire, sorcellerie, charmes, envoûtements et exorcisme.",
    features: [
      "Dissolution de pactes conscients ou inconscients",
      "Magie noire et sorcellerie",
      "Charmes et envoûtements",
      "Exorcisme",
      "Nettoyage énergétique complet",
    ],
    special: false,
  },

  {
    name: "Kinésiologie",
    price: "Prix libre",
    duration: "~1h",
    description: "Travail en kinésiologie sur un objectif à atteindre, le futur ou le passé, les traumatismes, les douleurs, les blocages, le Brain Gym et les allergies. Je suis en première année de formation : c'est avant tout pour m'entraîner, mais la méthode reste très efficace. Un échange — même symbolique — est le bienvenu.",
    features: [
      "Objectif à atteindre",
      "Traumatismes (futur ou passé)",
      "Douleurs et blocages",
      "Brain Gym",
      "Allergies",
    ],
    special: false,
    priceLabel: "",
  },
  {
    name: "Guidances",
    price: "20",
    duration: "Par écrit · WhatsApp ou PDF",
    description: "Des questions sur votre vie ? Vos blocages ? En amour ? Personnes toxiques ? Je vous envoie les guidances par écrit sur WhatsApp ou en PDF.",
    features: [
      "3 questions — 20 CHF",
      "5 questions — 30 CHF",
      "10 questions — 50 CHF",
      "Réponses envoyées par WhatsApp ou PDF",
      "Guidances personnalisées",
    ],
    special: false,
    priceLabel: "dès",
  },
];

const PRICE_IDS: Record<string, string> = {
  "Découverte": "offre_decouverte_chf",
  "Transformation": "offre_transformation_chf",
  "Premium": "offre_premium_chf",
  "Alchimie Totale": "offre_alchimie_chf",
  "Initiation Reiki Kundalini": "initiation_reiki_kundalini_chf",
  "Nettoyage de Maison": "nettoyage_maison_chf",
  "Soin Énergétique": "soin_energetique_chf",
  "Lecture d'Âme au Pendule": "lecture_ame_chf",
  "Soins Chamaniques": "soins_chamaniques_chf",
  "Bannissement & Nettoyage Énergétique": "bannissement_chf",
};

const OffersSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState("");
  const { openCheckout, checkoutElement } = useStripeCheckout();
  const paymentsEnabled = isPaymentsConfigured();

  const handleChoose = (offerName: string) => {
    setSelectedOffer(offerName);
    setDialogOpen(true);
  };

  const handlePay = (offerName: string) => {
    const priceId = PRICE_IDS[offerName];
    if (!priceId) return;
    openCheckout({ priceId, title: offerName });
  };


  return (
    <section id="offres" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <p className="text-primary font-body tracking-[0.3em] uppercase text-xs text-center mb-4">
          Les offres
        </p>
        <h2 className="font-heading text-4xl md:text-5xl text-center font-light mb-4 text-foreground">
          Choisis ton <span className="text-gradient-gold italic">niveau d'engagement</span>
        </h2>
        <p className="font-body text-muted-foreground/80 text-center text-sm max-w-2xl mx-auto mb-6 italic leading-relaxed">
          Toutes les séances sont payantes au prix libre, y compris le soin complet : tu choisis ta contribution selon tes moyens. Les montants ci-dessous sont des repères indicatifs, pas des prix imposés. La découverte d’environ 30 minutes est gratuite.
        </p>
        <div className="glow-line w-24 mx-auto mb-12" />

        <div className="grid gap-6 lg:grid-cols-3 mb-16">
          <div className="rounded-sm border border-primary/40 bg-card p-8">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3">Offert</p>
            <h3 className="font-heading text-2xl text-foreground mb-3">Lecture de la colonne vertébrale</h3>
            <p className="font-body text-sm leading-relaxed text-foreground/75 mb-4">
              Je te transmets au préalable une lecture symbolique de ta colonne vertébrale avec ses clés de guérison émotionnelles et spirituelles. Notre rencontre comprend une courte méditation de recouvrement d’âme pour découvrir mon approche.
            </p>
            <p className="font-body text-sm text-foreground/75 mb-6">Gratuit · environ {sessionOffer.discovery.durationMinutes} minutes · sans engagement.</p>
            <a href="/offre-decouverte-gratuite" className="inline-flex rounded-full bg-gradient-gold px-5 py-2.5 font-body text-sm font-semibold text-primary-foreground">Demander ma lecture offerte</a>
          </div>
          <div className="rounded-sm border border-primary bg-card p-8 shadow-gold ring-1 ring-primary/30 lg:col-span-2">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3">Soin complet · environ {sessionOffer.completeSession.durationMinutes / 60}h</p>
            <h3 className="font-heading text-3xl text-foreground mb-1">Le soin complet</h3>
            <p className="mb-4"><span className="font-heading text-4xl text-gradient-gold">Prix libre</span></p>
            <p className="font-body text-sm leading-relaxed text-foreground/75 mb-4">
              Un accompagnement personnalisé qui associe chamanisme, énergétique, kinésiologie (en formation, 1re année), activation Kundalini et massage. Je travaille sur les méridiens, les points d’acupression, la tête, la mâchoire, le ventre (hara), le psoas et différents points du corps, avec des pressions adaptées à ton confort et des méthodes de reboutement.
            </p>
            <p className="font-body text-sm leading-relaxed text-foreground/75 mb-4">
              Nous accueillons les sensations et les émotions pour favoriser la détente et la reconnexion à toi. Les thèmes de l’enfance ou d’avant la naissance peuvent être abordés comme pistes symboliques, sans établir de diagnostic ni de souvenirs.
            </p>
            <p className="font-body text-sm leading-relaxed text-foreground/75 mb-4">
              Il est aussi possible de faire uniquement du massage, dont le massage du ventre. Une séance complète dure environ 2 heures et reste payante au prix libre.
            </p>
            <p className="font-body text-xs text-muted-foreground">Accompagnement de bien-être : il ne remplace pas un suivi médical ou psychologique.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer: any, i) => (
            <div
              key={i}
              className={`relative rounded-sm p-8 border transition-all duration-500 flex flex-col ${
                offer.ultimate
                  ? "border-primary bg-card shadow-gold ring-1 ring-primary/30"
                  : offer.highlighted
                  ? "border-primary/50 bg-card shadow-gold"
                  : "border-border bg-card/60 hover:border-primary/20"
              }`}
            >
              {offer.highlighted && !offer.ultimate && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground font-body text-xs font-semibold tracking-wider uppercase px-4 py-1 rounded-sm">
                  Recommandé
                </div>
              )}
              {offer.ultimate && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground font-body text-xs font-semibold tracking-wider uppercase px-4 py-1 rounded-sm whitespace-nowrap">
                  Transformation ultime
                </div>
              )}
              {offer.free && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground font-body text-xs font-semibold tracking-wider uppercase px-4 py-1 rounded-sm">
                  Gratuite
                </div>
              )}

              <h3 className="font-heading text-2xl text-foreground mb-1">{offer.name}</h3>
              {offer.subtitle && (
                <p className="font-heading italic text-primary/90 text-sm mb-1">{offer.subtitle}</p>
              )}
              <p className="text-muted-foreground font-body text-sm mb-6">{offer.duration}</p>


              <div className="mb-6">
              {offer.free ? (
                  <span className="font-heading text-3xl text-gradient-gold">Gratuite</span>
                ) : (
                  <>
                    <span className="block font-heading text-3xl text-gradient-gold">Prix libre</span>
                    <span className="font-body text-sm text-muted-foreground">Repère indicatif : {offer.price}</span>
                    <span className="text-muted-foreground font-body text-sm ml-2">CHF</span>
                  </>
                )}
              </div>

              <p className="text-foreground/70 font-body text-sm mb-8 leading-relaxed">{offer.description}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {offer.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2">
                {paymentsEnabled && PRICE_IDS[offer.name] && (
                  <button
                    onClick={() => handlePay(offer.name)}
                    className="w-full inline-flex items-center justify-center gap-2 font-body text-sm font-semibold tracking-wider uppercase py-3 rounded-sm transition-all duration-300 bg-gradient-gold text-primary-foreground hover:shadow-gold"
                  >
                    <CreditCard className="w-4 h-4" />
                    Contribuer {offer.price} CHF en ligne
                  </button>
                )}
                <button
                  onClick={() => handleChoose(offer.name)}
                  className={`block w-full text-center font-body text-sm font-semibold tracking-wider uppercase py-3 rounded-sm transition-all duration-300 ${
                    (offer.highlighted || offer.ultimate) && !(paymentsEnabled && PRICE_IDS[offer.name])
                      ? "bg-gradient-gold text-primary-foreground hover:shadow-gold"
                      : "border border-primary/30 text-primary hover:bg-primary/10"
                  }`}
                >
                  {paymentsEnabled && PRICE_IDS[offer.name]
                    ? "Ou me contacter (prix libre)"
                    : offer.ultimate ? "Je m'engage totalement" : "Choisir cette offre"}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Services à la carte */}
        <div className="mt-20">
          <p className="text-primary font-body tracking-[0.3em] uppercase text-xs text-center mb-4">
            Services individuels
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-center font-light mb-4 text-foreground">
            À la <span className="text-gradient-gold italic">carte</span>
          </h2>
          <p className="font-body text-muted-foreground/80 text-center text-xs max-w-lg mx-auto mb-4 italic">
            Prix libre · Montants de référence indicatifs · On s’adapte à ta situation
          </p>
          <div className="glow-line w-16 mx-auto mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {alaCarteOffers.map((offer, i) => (
              <div
                key={i}
                className={`relative rounded-sm p-8 border transition-all duration-500 flex flex-col ${
                  offer.special
                    ? "border-primary/50 bg-card shadow-gold"
                    : "border-border bg-card/60 hover:border-primary/20"
                }`}
              >
                {offer.special && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground font-body text-xs font-semibold tracking-wider uppercase px-4 py-1 rounded-sm whitespace-nowrap">
                    Formation
                  </div>
                )}

                <h3 className="font-heading text-2xl text-foreground mb-1">{offer.name}</h3>
                <p className="text-muted-foreground font-body text-sm mb-6">{offer.duration}</p>

                <div className="mb-6">
                  {offer.priceLabel && (
                    <span className="text-muted-foreground font-body text-sm mr-1">{offer.priceLabel}</span>
                  )}
                  {offer.price.toString().toLowerCase().includes("libre") ? (
                    <span className="font-heading text-3xl text-gradient-gold">{offer.price}</span>
                  ) : (
                    <>
                      <span className="block font-heading text-3xl text-gradient-gold">Prix libre</span>
                    <span className="font-body text-sm text-muted-foreground">Repère indicatif : {offer.price}</span>
                      <span className="text-muted-foreground font-body text-sm ml-2">CHF</span>
                    </>
                  )}
                </div>

                <p className="text-foreground/70 font-body text-sm mb-8 leading-relaxed">{offer.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {offer.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2">
                  {paymentsEnabled && PRICE_IDS[offer.name] && !offer.price.toString().toLowerCase().includes("libre") && (
                    <button
                      onClick={() => handlePay(offer.name)}
                      className="w-full inline-flex items-center justify-center gap-2 font-body text-sm font-semibold tracking-wider uppercase py-3 rounded-sm transition-all duration-300 bg-gradient-gold text-primary-foreground hover:shadow-gold"
                    >
                      <CreditCard className="w-4 h-4" />
                      Contribuer {offer.price} CHF en ligne
                    </button>
                  )}
                  <button
                    onClick={() => handleChoose(offer.name)}
                    className={`block w-full text-center font-body text-sm font-semibold tracking-wider uppercase py-3 rounded-sm transition-all duration-300 ${
                      offer.special && !(paymentsEnabled && PRICE_IDS[offer.name])
                        ? "bg-gradient-gold text-primary-foreground hover:shadow-gold"
                        : "border border-primary/30 text-primary hover:bg-primary/10"
                    }`}
                  >
                    {paymentsEnabled && PRICE_IDS[offer.name] && !offer.price.toString().toLowerCase().includes("libre")
                      ? "Ou me contacter (prix libre)"
                      : offer.special ? "Commencer la formation" : "Réserver ce service"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ContactFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        offerName={selectedOffer}
      />
      {checkoutElement}
    </section>
  );
};

export default OffersSection;
