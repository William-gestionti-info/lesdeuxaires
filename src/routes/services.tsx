import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Résidence Les Deux Aires Montréal" },
      { name: "description", content: "Soins infirmiers 24/7, gastronomie locale, loisirs, sécurité, conciergerie : découvrez tous les services offerts à la Résidence Les Deux Aires." },
      { property: "og:title", content: "Services — Résidence Les Deux Aires" },
      { property: "og:description", content: "Découvrez nos services pour aînés autonomes et semi-autonomes à Montréal." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { n: "01", t: "Vie autonome", d: "Logements privés meublés à votre goût, avec conciergerie, entretien ménager hebdomadaire et buanderie incluse." },
  { n: "02", t: "Soins semi-autonomes", d: "Aide aux activités de la vie quotidienne, suivi de médication, soins d'hygiène et accompagnement personnalisé." },
  { n: "03", t: "Soins infirmiers 24/7", d: "Une équipe d'infirmières et de préposés présente en tout temps pour assurer votre santé et votre sécurité." },
  { n: "04", t: "Gastronomie locale", d: "Trois repas par jour préparés sur place par notre chef, menus saisonniers, options sans gluten et faible en sodium." },
  { n: "05", t: "Loisirs & culture", d: "Yoga doux, ateliers d'art, conférences, soirées musicales, sorties culturelles à Montréal — un calendrier riche." },
  { n: "06", t: "Sécurité & urgence", d: "Système d'appel d'urgence dans chaque appartement, surveillance discrète, personnel formé aux premiers soins." },
  { n: "07", t: "Transport adapté", d: "Service de navette pour rendez-vous médicaux et sorties planifiées, accompagnement disponible." },
  { n: "08", t: "Bien-être & santé", d: "Salon de coiffure, soins esthétiques, physiothérapie sur place et coordination avec votre médecin traitant." },
  { n: "09", t: "Court séjour & répit", d: "Séjours temporaires pour convalescence ou répit familial, avec accès complet aux services et activités." },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="px-6 pt-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-primary">Nos services</span>
          <h1 className="text-5xl md:text-7xl mt-4 mb-8 max-w-3xl leading-[1.05] text-balance">
            Tout ce qu'il faut pour <i className="text-primary">bien vivre</i>, ici.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            De l'accompagnement quotidien aux loisirs, en passant par la gastronomie et les soins
            de santé, nos services sont conçus pour s'adapter à chaque rythme de vie.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((s) => (
            <article key={s.n} className="bg-background p-10 hover:bg-accent/40 transition-colors">
              <div className="text-primary text-xl font-mono mb-4">{s.n}</div>
              <h2 className="text-2xl mb-3">{s.t}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 bg-accent/30 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Un service personnalisé selon vos besoins</h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Chaque résident bénéficie d'une évaluation personnalisée à l'arrivée pour définir un
            plan de services adapté. Ce plan évolue avec vous, en concertation avec votre famille
            et votre médecin.
          </p>
          <Link to="/contact" className="inline-block px-10 py-4 bg-foreground text-background rounded-sm font-medium uppercase tracking-widest text-xs hover:bg-primary transition-colors">
            Discuter de vos besoins
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}