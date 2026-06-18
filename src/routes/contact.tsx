import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Résidence Les Deux Aires Montréal" },
      { name: "description", content: "Contactez la Résidence Les Deux Aires à Montréal pour planifier une visite ou obtenir de l'information sur nos services pour aînés." },
      { property: "og:title", content: "Contact — Résidence Les Deux Aires" },
      { property: "og:description", content: "Planifiez votre visite à la Résidence Les Deux Aires." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="px-6 pt-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-primary">Contact</span>
          <h1 className="text-5xl md:text-7xl mt-4 mb-8 max-w-3xl leading-[1.05] text-balance">
            Venez ressentir <i className="text-primary">l'atmosphère</i> des Deux Aires.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Remplissez le formulaire ci-dessous : un conseiller en hébergement vous contactera
            sous 24 heures pour organiser votre visite, sans engagement.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 bg-background border border-border rounded-3xl p-10 lg:p-14 shadow-soft">
            <ContactForm />
          </div>

          <aside className="lg:col-span-2 space-y-8">
            <div className="bg-foreground text-background rounded-3xl p-10">
              <h2 className="font-display text-2xl mb-6">Informations</h2>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-background/60 mb-1">Adresse</dt>
                  <dd>Montréal, Québec</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-background/60 mb-1">Téléphone</dt>
                  <dd><a href="tel:+15140000000" className="hover:text-primary">(514) 000-0000</a></dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-background/60 mb-1">Courriel</dt>
                  <dd><a href="mailto:info@lesdeuxaires.com" className="hover:text-primary">info@lesdeuxaires.com</a></dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-widest text-background/60 mb-1">Heures de visite</dt>
                  <dd>Lundi au dimanche, 9h — 18h</dd>
                </div>
              </dl>
            </div>

            <div className="bg-accent/40 border border-border rounded-3xl p-10">
              <h3 className="font-display text-xl mb-3">Visite guidée gratuite</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Nos visites incluent une présentation complète des appartements, des espaces communs,
                de la salle à manger et des jardins. Comptez environ une heure.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}