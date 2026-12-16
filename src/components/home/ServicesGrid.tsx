import { Link } from "react-router-dom";

const services = [
  { t: "Soin énergétique chamanique", d: "Nettoyer ce qui pèse, retrouver les parties de toi qui se sont éloignées.", to: "/chamanisme-neuchatel" },
  { t: "Activation Kundalini", d: "Une approche énergétique pour explorer ton ressenti et ta connexion à toi.", to: "/la-kundalini" },
  { t: "Massage énergétique & libération somatique", d: "Méridiens, acupression, tête, mâchoire, ventre et psoas : un toucher adapté pour favoriser la détente.", to: "/massage-energetique-liberation-somatique" },
  { t: "Kinésiologie (en formation, 1re année)", d: "Le test musculaire pour explorer les stress et préciser tes objectifs.", to: "/kinesiologie-neuchatel" },
];

const ServicesGrid = () => (
  <section className="py-16 md:py-20">
    <div className="container mx-auto px-6 max-w-5xl">
      <h2 className="font-heading text-3xl md:text-4xl font-light text-center mb-3 text-foreground">
        Mes <span className="text-gradient-gold italic">accompagnements</span>
      </h2>
      <p className="text-center font-body text-sm text-foreground/70 mb-10">Séance complète : environ 2h · Payante au prix libre · Massage à Bevaix, énergétique aussi à distance</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((s) => (
          <Link key={s.to} to={s.to} className="p-6 rounded-sm border border-border bg-card/60 hover:border-primary/50 transition">
            <h3 className="font-heading text-xl text-foreground mb-2">{s.t}</h3>
            <p className="font-body text-sm text-foreground/75">{s.d}</p>
            <span className="mt-3 inline-block text-xs text-primary">En savoir plus →</span>
          </Link>
        ))}
      </div>
      <p className="font-body text-sm text-muted-foreground text-center mt-6">Les approches se combinent selon ton ressenti. <Link to="/offres" className="text-primary underline underline-offset-4">Voir toutes les offres</Link> · <Link to="/deroulement-seance" className="text-primary underline underline-offset-4">Déroulement d’une séance</Link></p>
    </div>
  </section>
);

export default ServicesGrid;
