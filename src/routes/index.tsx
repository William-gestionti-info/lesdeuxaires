import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroLounge from "@/assets/hero-lounge.jpg";
import gDining from "@/assets/gallery-dining.jpg";
import gGarden from "@/assets/gallery-garden.jpg";
import gApartment from "@/assets/gallery-apartment.jpg";
import gActivities from "@/assets/gallery-activities.jpg";
import gCare from "@/assets/gallery-care.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Résidence Les Deux Aires — Résidence pour aînés à Montréal" },
      { name: "description", content: "Résidence privée à Montréal pour personnes âgées autonomes et semi-autonomes. Logements privés, soins infirmiers, gastronomie et loisirs dans un cadre raffiné." },
      { property: "og:title", content: "Résidence Les Deux Aires — Montréal" },
      { property: "og:description", content: "Un milieu de vie chaleureux pour aînés à Montréal. Soins, loisirs, gastronomie." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Résidence Les Deux Aires",
          description: "Résidence privée pour personnes âgées autonomes et semi-autonomes à Montréal.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Montréal",
            addressRegion: "QC",
            addressCountry: "CA",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "42",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <TrustBar />
      <Gallery />
      <Services />
      <Story />
      <Testimonials />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative -mt-px min-h-[88vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroLounge}
        alt="Salon lumineux de la Résidence Les Deux Aires"
        className="absolute inset-0 w-full h-full object-cover animate-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background/90" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center animate-reveal">
        <span className="inline-block text-[11px] font-mono uppercase tracking-[0.3em] text-primary/80 mb-8">
          Résidence privée · Montréal
        </span>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-foreground mb-2">
          Le potentiel humain :
        </h1>
        <p
          className="text-6xl md:text-8xl text-primary mb-10 leading-none"
          style={{ fontFamily: "var(--font-script)" }}
        >
          il est infini
        </p>
        <p className="text-base md:text-lg text-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed">
          Un milieu de vie chaleureux pour aînés autonomes et semi-autonomes,
          où la dignité, le confort et la liberté se rencontrent au cœur de Montréal.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:brightness-110 transition-all shadow-elegant"
          >
            <span className="w-7 h-7 rounded-full bg-primary-foreground/15 grid place-items-center text-xs">▶</span>
            Planifier une visite
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center px-7 py-4 border border-foreground/25 text-foreground rounded-full font-medium hover:bg-foreground hover:text-background transition-all"
          >
            Découvrir nos services
          </Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-foreground/50">
        <span className="text-[10px] uppercase tracking-[0.3em]">Découvrir</span>
        <div className="w-px h-12 bg-foreground/30 animate-pulse" />
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="py-20 bg-accent/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-12 text-center md:text-left">
        <div className="max-w-sm">
          <h2 className="text-3xl mb-4">Une approche centrée sur l'humain</h2>
          <p className="text-sm text-muted-foreground">
            Nos services s'adaptent à votre rythme de vie, pas l'inverse.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            ["24/7", "Soutien & soins"],
            ["15+", "Activités hebdo"],
            ["4.8★", "Avis Google"],
            ["98%", "Satisfaction"],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="block text-3xl font-display">{k}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [
    { src: gDining, alt: "Salle à manger élégante avec service aux tables", title: "Gastronomie", span: "md:col-span-2 md:row-span-2", ratio: "aspect-[16/10]" },
    { src: gApartment, alt: "Appartement privé lumineux", title: "Appartements", span: "", ratio: "aspect-[4/5]" },
    { src: gGarden, alt: "Jardin et terrasse fleurie", title: "Jardins & terrasses", span: "", ratio: "aspect-square" },
    { src: gActivities, alt: "Atelier d'art entre résidents", title: "Loisirs & culture", span: "", ratio: "aspect-[4/5]" },
    { src: gCare, alt: "Personnel soignant attentif", title: "Soins infirmiers", span: "", ratio: "aspect-square" },
  ];
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Galerie</span>
            <h2 className="text-4xl md:text-5xl mt-3">Le milieu de vie</h2>
          </div>
          <Link to="/services" className="text-sm font-medium border-b border-primary pb-1 text-foreground hover:text-primary transition-colors">
            Découvrir nos espaces
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-4 md:auto-rows-[200px]">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-xl bg-accent ${it.span} ${it.ratio} md:aspect-auto`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-foreground/70 to-transparent text-background text-sm font-display">
                {it.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { n: "01", t: "Vie Autonome", d: "Appartements privés avec conciergerie, entretien ménager et buanderie inclus pour une liberté totale au quotidien." },
    { n: "02", t: "Soins Personnalisés", d: "Une équipe infirmière sur place 24h/24 pour le suivi de la médication, l'aide à l'hygiène et les soins de santé courants." },
    { n: "03", t: "Gastronomie Locale", d: "Trois repas équilibrés par jour préparés sur place par notre chef, mettant en valeur les produits de saison du Québec." },
    { n: "04", t: "Loisirs & Culture", d: "Yoga doux, cercles de lecture, sorties culturelles à Montréal, ateliers d'art : un calendrier riche chaque semaine." },
    { n: "05", t: "Sécurité 24/7", d: "Système d'appel d'urgence dans chaque appartement, surveillance discrète et personnel formé en tout temps." },
    { n: "06", t: "Transport & Conciergerie", d: "Service de navette pour les rendez-vous médicaux, sorties planifiées et accompagnement personnalisé." },
  ];
  return (
    <section className="py-24 bg-foreground text-background px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-primary">Nos services</span>
          <h2 className="text-4xl md:text-5xl mt-3 mb-6">Services sur mesure</h2>
          <p className="text-lg text-background/60">
            Pour que chaque résident puisse s'épanouir en toute sérénité, entouré d'une équipe attentive.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((s) => (
            <div key={s.n} className="space-y-4">
              <div className="text-primary text-2xl font-mono">{s.n}</div>
              <h3 className="text-xl">{s.t}</h3>
              <p className="text-sm text-background/60 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-primary">Notre engagement</span>
        <h2 className="text-4xl md:text-5xl mt-3 mb-10">Vivre pleinement, en toute confiance</h2>

        <div className="prose-content space-y-6 text-foreground/80 text-[17px] leading-[1.8]">
          <p>
            La Résidence Les Deux Aires offre bien plus qu'un toit : nous proposons une véritable
            philosophie de vie centrée sur le respect de l'individu. Située dans un quartier paisible
            de Montréal, notre résidence privée accueille les personnes âgées autonomes et semi-autonomes
            qui souhaitent conserver leur indépendance tout en profitant d'un environnement sécurisant
            et chaleureux.
          </p>
          <p>
            Nous comprenons que le passage vers une résidence pour aînés est une étape importante
            de la vie, autant pour la personne concernée que pour sa famille. C'est pourquoi chaque
            détail de notre milieu de vie a été pensé pour ressembler à un chez-soi, tout en offrant
            la tranquillité d'esprit que procure la présence d'une équipe professionnelle disponible
            en tout temps.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">Une localisation privilégiée à Montréal</h3>
          <p>
            À proximité des parcs, des commerces locaux, des centres hospitaliers et des transports
            en commun, Les Deux Aires permet aux résidents de maintenir un lien fort avec la vie
            urbaine tout en bénéficiant du calme de nos jardins privés. L'accessibilité est au cœur
            de notre conception architecturale : ascenseurs, rampes, salles de bain adaptées et
            corridors larges garantissent une circulation aisée pour les personnes à mobilité réduite.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">Des appartements pensés pour le confort</h3>
          <p>
            Chaque résident dispose de son propre logement — studio, 3½ ou 4½ — avec cuisinette,
            salle de bain adaptée et espace de vie lumineux. Nos appartements sont conçus pour
            offrir une intimité réelle tout en permettant un accès rapide aux services communs :
            salle à manger, salons, bibliothèque, salle d'activités et jardins. Vous apportez vos
            meubles, vos souvenirs, votre histoire — nous fournissons le cadre.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">Soutien et soins de qualité</h3>
          <p>
            Pour nos résidents semi-autonomes, nous offrons une gamme complète de services de soutien
            personnalisés : aide aux activités de la vie quotidienne, distribution de la médication,
            soins d'hygiène, suivi médical et coordination avec votre médecin traitant. Notre personnel
            soignant — infirmières, préposés aux bénéficiaires et auxiliaires familiales — est formé
            pour intervenir avec discrétion et professionnalisme, garantissant que chaque résident
            reçoit l'attention dont il a besoin tout en préservant son intimité et son sentiment
            d'indépendance.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">Une vie sociale dynamique et enrichissante</h3>
          <p>
            L'isolement est l'un des plus grands défis du troisième âge. Aux Deux Aires, nous le
            combattons activement grâce à une programmation hebdomadaire riche et variée : cours
            de yoga doux et de tai-chi adaptés, cercles de lecture, soirées musicales et conférences,
            ateliers d'art, jeux de société, projections de films et sorties culturelles dans les
            musées et théâtres de Montréal. Notre animatrice de vie sociale conçoit le calendrier
            en concertation avec les résidents pour que les activités reflètent leurs intérêts réels.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">Une cuisine maison, saine et savoureuse</h3>
          <p>
            Notre chef et son équipe préparent chaque jour trois repas équilibrés servis dans une
            salle à manger élégante et conviviale. Les menus, élaborés avec une nutritionniste,
            mettent en valeur les produits frais et locaux du Québec, tout en respectant les régimes
            spéciaux : diabète, faible en sodium, sans gluten, textures modifiées. Nous croyons que
            la table est un moment de plaisir, de partage et de santé.
          </p>

          <h3 className="text-2xl md:text-3xl pt-6">La tranquillité d'esprit pour les familles</h3>
          <p>
            Choisir Les Deux Aires, c'est aussi offrir à vos proches la certitude que vous êtes
            entouré, en sécurité et heureux. Notre équipe communique régulièrement avec les familles,
            organise des rencontres et reste disponible pour répondre à toutes vos questions. Nous
            considérons les familles comme des partenaires essentiels dans le mieux-être de nos
            résidents.
          </p>

          <p>
            En choisissant notre résidence, vous optez pour une qualité de vie supérieure, où la
            sécurité rime avec liberté, et où chaque jour est une invitation au bien-être. Venez
            nous visiter — nous serons heureux de vous faire découvrir l'atmosphère unique des
            Deux Aires.
          </p>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Marie-Claude T.",
    role: "Famille de résidente",
    rating: 5,
    text: "Le personnel est d'une gentillesse incroyable. Ma mère se sent en sécurité et a retrouvé le goût de participer à des activités de groupe. Un endroit chaleureux et bien tenu.",
  },
  {
    name: "Jean-Pierre L.",
    role: "Résident depuis 2022",
    rating: 5,
    text: "Dès mon arrivée, j'ai su que c'était l'endroit parfait. Le calme, la beauté des lieux et la qualité de la nourriture sont remarquables. Je m'y sens vraiment chez moi.",
  },
  {
    name: "Lucie M.",
    role: "Avis Google",
    rating: 5,
    text: "La nourriture est excellente et les lieux sont toujours impeccables. C'est un milieu de vie haut de gamme sans jamais être froid. L'équipe connaît chaque résident par son prénom.",
  },
  {
    name: "Marc-Antoine D.",
    role: "Visiteur",
    rating: 5,
    text: "Un grand merci à l'équipe pour l'accompagnement lors de l'installation de mon père. Service humain et très professionnel. Les jardins sont magnifiques l'été.",
  },
  {
    name: "Hélène B.",
    role: "Famille de résident",
    rating: 5,
    text: "Après avoir visité plusieurs résidences à Montréal, notre choix s'est arrêté sur Les Deux Aires. L'atmosphère y est unique, à la fois élégante et accueillante.",
  },
  {
    name: "Robert P.",
    role: "Résident",
    rating: 4,
    text: "Une belle résidence avec un personnel attentionné. Les activités sont variées et bien organisées. Je recommande sans hésiter.",
  },
];

function Testimonials() {
  return (
    <section className="py-24 bg-accent/30 px-6 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Témoignages</span>
            <h2 className="text-4xl md:text-5xl mt-3">Ce que disent nos résidents</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-primary text-lg tracking-widest">★★★★★</div>
            <span className="font-semibold text-sm">4.8/5 sur Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article key={t.name} className="bg-background p-8 rounded-2xl border border-border shadow-soft tilt-card tilt-card-hover">
              <div className="text-primary text-sm tracking-widest mb-4">
                {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
              </div>
              <p className="italic text-foreground/85 leading-relaxed mb-6 text-[15px]">« {t.text} »</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="size-10 rounded-full bg-primary/15 grid place-items-center font-display text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-background rounded-3xl ring-1 ring-black/5 shadow-elegant overflow-hidden grid lg:grid-cols-2">
          <div className="p-10 lg:p-16">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Contact</span>
            <h2 className="text-3xl md:text-4xl mt-3 mb-3">Planifier une visite</h2>
            <p className="text-muted-foreground mb-8">
              Un conseiller vous rappellera sous 24 heures pour organiser votre visite, sans engagement.
            </p>
            <ContactForm />
          </div>
          <div className="bg-accent hidden lg:flex flex-col justify-center p-16 relative">
            <div className="relative z-10">
              <h3 className="font-display text-2xl italic mb-6 leading-snug">
                « Le calme et la beauté des lieux sont sans pareils. Une équipe humaine, présente,
                et un environnement digne. »
              </h3>
              <div>
                <p className="text-sm font-bold">Jean-Pierre L.</p>
                <p className="text-xs text-foreground/60">Résident depuis 2022</p>
              </div>
            </div>
            <img
              src={gGarden}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
