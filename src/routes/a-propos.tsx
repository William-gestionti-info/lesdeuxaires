import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import exterior from "@/assets/about-exterior.jpg";
import care from "@/assets/gallery-care.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À Propos — Résidence Les Deux Aires" },
      { name: "description", content: "Découvrez la mission, l'histoire et l'équipe de la Résidence Les Deux Aires à Montréal — un milieu de vie pour aînés autonomes et semi-autonomes." },
      { property: "og:title", content: "À Propos — Résidence Les Deux Aires" },
      { property: "og:description", content: "Notre mission : offrir un milieu de vie raffiné, sécuritaire et chaleureux aux aînés de Montréal." },
      { property: "og:url", content: "/a-propos" },
    ],
    links: [{ rel: "canonical", href: "/a-propos" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="px-6 pt-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-primary">À propos</span>
          <h1 className="text-5xl md:text-7xl mt-4 mb-8 max-w-3xl leading-[1.05] text-balance">
            Une résidence pensée comme un <i className="text-primary">chez-soi</i>.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Depuis sa fondation, la Résidence Les Deux Aires accueille les aînés de Montréal dans
            un environnement où l'élégance discrète rencontre la chaleur humaine.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto perspective-1000">
          <div className="rounded-3xl overflow-hidden ring-1 ring-black/5 shadow-elegant animate-zoom">
            <img
              src={exterior}
              alt="Façade de la Résidence Les Deux Aires à Montréal au crépuscule"
              loading="lazy"
              width={1600}
              height={1024}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Notre mission</span>
            <h2 className="text-3xl md:text-4xl mt-3 mb-6">Préserver l'autonomie, célébrer la vie</h2>
            <div className="space-y-5 text-foreground/80 leading-relaxed">
              <p>
                Notre mission est simple : offrir aux personnes âgées un milieu de vie où elles
                peuvent continuer à vivre pleinement, entourées, en sécurité, et dans la dignité.
              </p>
              <p>
                Nous croyons qu'avancer en âge ne signifie pas renoncer à ses passions, à son
                autonomie ou à son individualité. Chaque résident est unique, et notre rôle est
                d'accompagner ce parcours avec respect et bienveillance.
              </p>
            </div>
          </div>
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Nos valeurs</span>
            <h2 className="text-3xl md:text-4xl mt-3 mb-6">Quatre principes guident notre quotidien</h2>
            <dl className="space-y-6">
              {[
                ["Dignité", "Respect total de l'intimité, du rythme et des choix de chaque résident."],
                ["Sécurité", "Une équipe formée présente 24h/24, dans un cadre adapté."],
                ["Communauté", "Un milieu de vie où les liens humains se tissent au quotidien."],
                ["Excellence", "Une exigence constante sur la qualité des soins, des repas et des espaces."],
              ].map(([t, d]) => (
                <div key={t} className="border-l-2 border-primary pl-5">
                  <dt className="font-display text-xl">{t}</dt>
                  <dd className="text-sm text-muted-foreground mt-1">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-foreground text-background px-6 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img
            src={care}
            alt="Membre de l'équipe soignante avec une résidente"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover rounded-2xl shadow-elegant"
          />
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Notre équipe</span>
            <h2 className="text-3xl md:text-5xl mt-3 mb-8">Des gens, avant tout.</h2>
            <p className="text-background/70 leading-relaxed mb-6">
              Notre équipe pluridisciplinaire — infirmières, préposés, animateurs, cuisiniers,
              concierges — partage une même conviction : prendre soin d'une personne âgée,
              c'est prendre soin d'une vie entière.
            </p>
            <p className="text-background/70 leading-relaxed">
              Nous recrutons sur le savoir-faire, mais surtout sur le savoir-être. C'est ce qui
              fait la différence entre une résidence et un véritable milieu de vie.
            </p>
            <Link to="/contact" className="inline-block mt-10 px-8 py-4 bg-primary text-primary-foreground rounded-sm font-medium hover:brightness-110">
              Rencontrer notre équipe
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}